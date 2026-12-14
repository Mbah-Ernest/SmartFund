using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text.RegularExpressions;
using SmartFund.Application.DTOs;
using SmartFund.Application.Interfaces;
using SmartFund.Domain.Exceptions;
using UglyToad.PdfPig;

namespace SmartFund.Infrastructure.Pdf
{
    /// <summary>A word and its position on a page (PDF units, origin bottom-left).</summary>
    public readonly record struct PdfWord(double X, double Y, string Text);

    /// <summary>
    /// Parser for OPay's account statement layout. Columns are identified by their x position;
    /// a description can wrap above and below the line that carries the date and amounts.
    /// </summary>
    public sealed class OpayStatementParser : IOpayStatementParser
    {
        private const double DateColumnEnd = 120;
        private const double DescriptionStart = 160;
        private const double DebitStart = 285;
        private const double CreditStart = 328;
        private const double BalanceStart = 368;
        private const double ChannelStart = 418;
        private const double ReferenceStart = 458;

        private static readonly Regex DateTimeRx = new(@"^\d{2} [A-Za-z]{3} \d{4} \d{2}:\d{2}:\d{2}$", RegexOptions.Compiled);
        private static readonly Regex SummaryRx = new(@"^₦([\d,]+\.\d{2}) ₦([\d,]+\.\d{2}) (\d+)$", RegexOptions.Compiled);
        private static readonly Regex PeriodRx = new(@"Period: (\d{2} [A-Za-z]{3} \d{4}) - (\d{2} [A-Za-z]{3} \d{4})", RegexOptions.Compiled);
        private static readonly Regex AccountRx = new(@"^(.*?) (\d{10})$", RegexOptions.Compiled);

        public OpayStatement Parse(Stream pdf)
        {
            List<IReadOnlyList<PdfWord>> pages;
            try
            {
                using var document = PdfDocument.Open(pdf);
                pages = document.GetPages()
                    .Select(p => (IReadOnlyList<PdfWord>)p.GetWords()
                        .Select(w => new PdfWord(w.BoundingBox.Left, w.BoundingBox.Bottom, w.Text))
                        .ToList())
                    .ToList();
            }
            catch (Exception ex) when (ex is not OutOfMemoryException)
            {
                throw new DomainException("This file could not be read as a PDF. Upload the statement exactly as OPay sent it.");
            }

            return ParsePages(pages);
        }

        public static OpayStatement ParsePages(IReadOnlyList<IReadOnlyList<PdfWord>> pages)
        {
            var sections = new List<SectionBuilder>();
            SectionBuilder? current = null;
            string? accountNumber = null;
            var accountName = "";
            DateTime periodStart = default, periodEnd = default;
            var inHeading = true;
            // A description can be split between the bottom of one page and the top of the next.
            RowBuilder? previousRow = null;
            var carried = "";

            foreach (var page in pages)
            {
                var anchors = new List<(double Y, RowBuilder Row)>();
                var descriptionLines = new List<(double Y, string Text)>();
                var lines = ToLines(page);

                for (var i = 0; i < lines.Count; i++)
                {
                    var line = lines[i];
                    var text = Join(line.Words);

                    if (text is "Wallet Account" or "Savings Account")
                    {
                        current = new SectionBuilder(text == "Wallet Account" ? OpaySectionKind.Wallet : OpaySectionKind.Savings);
                        sections.Add(current);
                        inHeading = true;
                        continue;
                    }

                    // The next section's heading starts before its title, on the same page as table rows.
                    if (PeriodRx.IsMatch(text))
                        inHeading = true;

                    if (inHeading)
                    {
                        var period = PeriodRx.Match(text);
                        if (period.Success)
                        {
                            periodStart = ParseDate(period.Groups[1].Value, "dd MMM yyyy");
                            periodEnd = ParseDate(period.Groups[2].Value, "dd MMM yyyy");
                        }
                        else if (text == "Account Name Account Number" && i + 1 < lines.Count)
                        {
                            var account = AccountRx.Match(Join(lines[i + 1].Words));
                            if (account.Success)
                            {
                                accountName = account.Groups[1].Value.Trim();
                                accountNumber = account.Groups[2].Value;
                            }
                        }
                        else if (current is not null && i + 1 < lines.Count && text.StartsWith("Opening Balance Total Debit", StringComparison.Ordinal))
                        {
                            (current.Opening, current.TotalDebit, current.DebitCount) = ParseSummary(Join(lines[i + 1].Words));
                        }
                        else if (current is not null && i + 1 < lines.Count && text.StartsWith("Closing Balance Total Credit", StringComparison.Ordinal))
                        {
                            (current.Closing, current.TotalCredit, current.CreditCount) = ParseSummary(Join(lines[i + 1].Words));
                        }
                        else if (text.StartsWith("Trans. Time", StringComparison.Ordinal))
                        {
                            inHeading = false;
                        }
                        continue;
                    }

                    // Repeated column headings at the top of later pages.
                    if (text.StartsWith("Trans. Time", StringComparison.Ordinal))
                        continue;

                    var description = Join(line.Words.Where(w => w.X >= DescriptionStart && w.X < DebitStart));
                    if (description.Length > 0)
                        descriptionLines.Add((line.Y, description));

                    var time = Join(line.Words.Where(w => w.X < DateColumnEnd));
                    if (current is null || !DateTimeRx.IsMatch(time))
                        continue;

                    var debit = Join(line.Words.Where(w => w.X >= DebitStart && w.X < CreditStart));
                    var credit = Join(line.Words.Where(w => w.X >= CreditStart && w.X < BalanceStart));
                    var balance = Join(line.Words.Where(w => w.X >= BalanceStart && w.X < ChannelStart));
                    var reference = string.Concat(line.Words.Where(w => w.X >= ReferenceStart).Select(w => w.Text));

                    var row = new RowBuilder(
                        ParseDate(time, "dd MMM yyyy HH:mm:ss"),
                        ParseAmount(debit), ParseAmount(credit), ParseAmount(balance), reference);
                    anchors.Add((line.Y, row));
                    current.Rows.Add(row);
                }

                if (anchors.Count > 0 && carried.Length > 0)
                {
                    anchors[0].Row.Description = carried;
                    carried = "";
                }

                carried = $"{carried} {AttachDescriptions(anchors, descriptionLines, previousRow)}".Trim();
                if (anchors.Count > 0)
                    previousRow = anchors[^1].Row;
            }

            if (accountNumber is null || periodStart == default || sections.Count == 0 || sections.All(s => s.Rows.Count == 0))
                throw new DomainException("This does not look like an OPay account statement.");

            var built = sections.Select(s => s.Build()).ToList();

            foreach (var s in built)
            {
                // A layout change must fail loudly rather than import half a statement.
                if (s.Rows.Count(r => r.Debit > 0) != s.DebitCount || s.Rows.Count(r => r.Credit > 0) != s.CreditCount)
                    throw new DomainException(
                        $"Could not read every {s.Kind} row: the statement lists {s.DebitCount} debits and {s.CreditCount} credits, " +
                        $"but {s.Rows.Count(r => r.Debit > 0)} and {s.Rows.Count(r => r.Credit > 0)} were found. Nothing was imported.");
            }

            return new OpayStatement(accountNumber, accountName, periodStart, periodEnd, built);
        }

        // A wrapped description is a block of closely spaced lines around its dated line.
        // Returns text that belongs to the first row of the next page.
        private static string AttachDescriptions(
            List<(double Y, RowBuilder Row)> anchors,
            List<(double Y, string Text)> lines,
            RowBuilder? previousRow)
        {
            const double sameBlockGap = 10.5;
            const double reach = 6;
            var forNextPage = new List<string>();

            var start = 0;
            while (start < lines.Count)
            {
                var end = start;
                while (end + 1 < lines.Count && lines[end].Y - lines[end + 1].Y <= sameBlockGap)
                    end++;

                var top = lines[start].Y;
                var bottom = lines[end].Y;
                var block = string.Join(" ", lines.Skip(start).Take(end - start + 1).Select(l => l.Text));
                start = end + 1;

                var owner = anchors
                    .Where(a => a.Y <= top + reach && a.Y >= bottom - reach)
                    .OrderBy(a => Math.Abs(a.Y - (top + bottom) / 2))
                    .Select(a => a.Row)
                    .FirstOrDefault();

                // A block with no dated line of its own is the other half of a row on a neighbouring page.
                if (owner is null && (anchors.Count == 0 || top < anchors[^1].Y))
                {
                    forNextPage.Add(block);
                    continue;
                }

                owner ??= previousRow ?? anchors[0].Row;
                owner.Description = $"{owner.Description} {block}".Trim();
            }

            return string.Join(" ", forNextPage);
        }

        private static List<(double Y, List<PdfWord> Words)> ToLines(IReadOnlyList<PdfWord> words)
        {
            const double sameLine = 1.5;
            var lines = new List<(double Y, List<PdfWord> Words)>();

            foreach (var word in words.OrderByDescending(w => w.Y))
            {
                if (lines.Count > 0 && lines[^1].Y - word.Y <= sameLine)
                    lines[^1].Words.Add(word);
                else
                    lines.Add((word.Y, new List<PdfWord> { word }));
            }

            foreach (var line in lines)
                line.Words.Sort((a, b) => a.X.CompareTo(b.X));

            return lines;
        }

        private static string Join(IEnumerable<PdfWord> words) => string.Join(" ", words.Select(w => w.Text));

        private static DateTime ParseDate(string value, string format) =>
            DateTime.ParseExact(value, format, CultureInfo.InvariantCulture);

        private static decimal ParseAmount(string value)
        {
            if (value == "--") return 0m;
            if (decimal.TryParse(value, NumberStyles.AllowThousands | NumberStyles.AllowDecimalPoint, CultureInfo.InvariantCulture, out var amount))
                return amount;
            throw new DomainException($"Could not read an amount in the statement ('{value}'). Nothing was imported.");
        }

        private static (decimal Balance, decimal Total, int Count) ParseSummary(string text)
        {
            var m = SummaryRx.Match(text);
            if (!m.Success)
                throw new DomainException("Could not read the statement summary. Nothing was imported.");
            return (ParseAmount(m.Groups[1].Value), ParseAmount(m.Groups[2].Value),
                int.Parse(m.Groups[3].Value, CultureInfo.InvariantCulture));
        }

        private sealed class RowBuilder(DateTime time, decimal debit, decimal credit, decimal balance, string reference)
        {
            public string Description { get; set; } = "";

            public OpayRow Build() => new(time, Description, debit, credit, balance, reference);
        }

        private sealed class SectionBuilder(OpaySectionKind kind)
        {
            public decimal Opening, Closing, TotalDebit, TotalCredit;
            public int DebitCount, CreditCount;
            public List<RowBuilder> Rows { get; } = new();

            public OpaySection Build() => new(
                kind, Opening, Closing, TotalDebit, DebitCount, TotalCredit, CreditCount,
                Rows.Select(r => r.Build()).ToList());
        }
    }
}
