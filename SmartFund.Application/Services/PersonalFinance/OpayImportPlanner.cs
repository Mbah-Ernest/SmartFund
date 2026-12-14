using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Numerics;
using System.Security.Cryptography;
using System.Text;
using SmartFund.Application.DTOs;
using SmartFund.Domain.PersonalFinance.Enums;

namespace SmartFund.Application.Services.PersonalFinance
{
    public sealed record PlannedLeg(OpaySectionKind Section, OpayRow Row, string Fingerprint);

    /// <summary>Money that entered or left OPay. <see cref="Category"/> is the built-in choice.</summary>
    public sealed record PlannedEntry(PlannedLeg Leg, PersonalTransactionType Type, string Category, decimal Amount);

    /// <summary>Money moved between the Wallet and Savings balances of the same account.</summary>
    public sealed record PlannedTransfer(PlannedLeg From, PlannedLeg To, decimal Amount);

    public sealed record OpayImportPlan(
        IReadOnlyList<PlannedEntry> Entries,
        IReadOnlyList<PlannedTransfer> Transfers,
        int FailedAttempts,
        IReadOnlyList<string> Warnings);

    /// <summary>Turns a parsed statement into ledger movements. Pure: no database access.</summary>
    public static class OpayImportPlanner
    {
        // Limits for the search in FindFailedAttempts. OPay lists rows from the same few
        // minutes in no fixed order, so each step may look a little way ahead.
        private const int LookAhead = 10;
        private const int MaxWaiting = 8;
        private const int SearchWidth = 400;
        private const double ReorderSeconds = 900;

        // Costs of the ways to explain a row whose printed balance does not follow.
        private const int FailedEmptyCost = 10;
        private const int FailedCost = 11;
        private const int HeldCost = 12;
        private const int UnexplainedCost = 250;

        public static OpayImportPlan Plan(long userId, OpayStatement statement)
        {
            var warnings = new List<string>();
            var legs = new List<PlannedLeg>();
            var failedAttempts = 0;

            foreach (var section in statement.Sections)
            {
                var failed = FindFailedAttempts(section);
                failedAttempts += failed.Count;

                var kept = section.Rows.Where(r => !failed.Contains(r)).ToList();
                var debits = kept.Sum(r => r.Debit);
                var credits = kept.Sum(r => r.Credit);
                if (debits != section.TotalDebit || credits != section.TotalCredit)
                {
                    warnings.Add(
                        $"{section.Kind}: imported money out ₦{debits:N2} and in ₦{credits:N2}, " +
                        $"but the statement says ₦{section.TotalDebit:N2} and ₦{section.TotalCredit:N2}.");
                }

                var seen = new Dictionary<string, int>();
                foreach (var row in kept)
                {
                    var key = string.Create(CultureInfo.InvariantCulture,
                        $"{userId}|{statement.AccountNumber}|{section.Kind}|{row.Reference}|{row.Time:s}|{row.Debit:F2}|{row.Credit:F2}");
                    // Two truly identical rows are two payments, so number the repeats.
                    seen[key] = seen.GetValueOrDefault(key) + 1;
                    if (seen[key] > 1) key += $"|{seen[key]}";

                    legs.Add(new PlannedLeg(section.Kind, row,
                        Convert.ToHexStringLower(SHA256.HashData(Encoding.UTF8.GetBytes(key)))));
                }
            }

            // The same reference appearing in both balances, in opposite directions, is an internal move.
            var savings = legs
                .Where(l => l.Section == OpaySectionKind.Savings)
                .GroupBy(l => l.Row.Reference)
                .ToDictionary(g => g.Key, g => g.ToList());

            var transfers = new List<PlannedTransfer>();
            var paired = new HashSet<PlannedLeg>(ReferenceEqualityComparer.Instance);

            foreach (var wallet in legs.Where(l => l.Section == OpaySectionKind.Wallet))
            {
                if (!savings.TryGetValue(wallet.Row.Reference, out var candidates)) continue;

                var match = candidates.FirstOrDefault(s =>
                    !paired.Contains(s) && s.Row.Debit == wallet.Row.Credit && s.Row.Credit == wallet.Row.Debit);
                if (match is null) continue;

                paired.Add(wallet);
                paired.Add(match);
                var walletPays = wallet.Row.Debit > 0;
                transfers.Add(new PlannedTransfer(
                    walletPays ? wallet : match,
                    walletPays ? match : wallet,
                    walletPays ? wallet.Row.Debit : wallet.Row.Credit));
            }

            var entries = legs
                .Where(l => !paired.Contains(l) && (l.Row.Debit > 0 || l.Row.Credit > 0))
                .Select(l =>
                {
                    var isDebit = l.Row.Debit > 0;
                    return new PlannedEntry(
                        l,
                        isDebit ? PersonalTransactionType.Expense : PersonalTransactionType.Income,
                        CategoryFor(l.Row.Description, isDebit, statement.AccountName),
                        isDebit ? l.Row.Debit : l.Row.Credit);
                })
                .ToList();

            return new OpayImportPlan(entries, transfers, failedAttempts, warnings);
        }

        private readonly record struct SearchState(decimal Balance, int Next, ulong Waiting, decimal Held);

        private sealed record FailedRow(int Index, FailedRow? Previous);

        /// <summary>
        /// OPay prints payments that never went through. Some show a ₦0.00 balance and are retried;
        /// some keep the money for a few rows and give it back without a line saying so. This finds
        /// the explanation of the running balance that needs the fewest such payments.
        /// </summary>
        private static HashSet<OpayRow> FindFailedAttempts(OpaySection section)
        {
            var rows = section.Rows.OrderBy(r => r.Time).ToList();
            // Waiting is a bit mask: bit k set means row (Next - 1 - k) has not been placed yet.
            var states = new Dictionary<SearchState, (int Cost, FailedRow? Failed)>
            {
                [new SearchState(section.OpeningBalance, 0, 0, 0)] = (0, null)
            };
            var candidates = new List<int>(MaxWaiting + LookAhead);

            for (var step = 0; step < rows.Count; step++)
            {
                var next = new Dictionary<SearchState, (int Cost, FailedRow? Failed)>();

                foreach (var (state, (cost, failed)) in states)
                {
                    candidates.Clear();
                    for (var k = 63; k >= 0; k--)
                        if ((state.Waiting >> k & 1) != 0) candidates.Add(state.Next - 1 - k);
                    for (var j = state.Next; j < Math.Min(rows.Count, state.Next + LookAhead); j++)
                        candidates.Add(j);

                    var oldest = candidates[0];

                    void Move(int index, decimal balance, decimal held, int extra, bool isFailure)
                    {
                        var position = state.Next;
                        var waiting = state.Waiting;
                        if (index < position)
                        {
                            waiting &= ~(1UL << (position - 1 - index));
                        }
                        else
                        {
                            var advance = index + 1 - position;
                            if (waiting != 0 && 64 - BitOperations.LeadingZeroCount(waiting) + advance > 64) return;
                            waiting = advance >= 64 ? 0 : waiting << advance;
                            for (var skipped = position; skipped < index; skipped++)
                                waiting |= 1UL << (index - skipped);
                            position = index + 1;
                        }

                        if (BitOperations.PopCount(waiting) > MaxWaiting) return;

                        var key = new SearchState(balance, position, waiting, held);
                        var total = cost + extra;
                        if (!next.TryGetValue(key, out var best) || total < best.Cost)
                            next[key] = (total, isFailure ? new FailedRow(index, failed) : failed);
                    }

                    foreach (var j in candidates)
                    {
                        if ((rows[j].Time - rows[oldest].Time).TotalSeconds > ReorderSeconds) break;

                        var row = rows[j];
                        if (state.Balance - row.Debit + row.Credit == row.BalanceAfter)
                            Move(j, row.BalanceAfter, state.Held, 0, false);
                        else if (state.Held > 0 && state.Balance + state.Held - row.Debit + row.Credit == row.BalanceAfter)
                            Move(j, row.BalanceAfter, 0, 0, false); // the held money came back
                    }

                    // Only the longest-waiting row can be given up on.
                    var first = rows[oldest];
                    if (first.Debit > 0)
                    {
                        Move(oldest, state.Balance, state.Held, first.BalanceAfter == 0 ? FailedEmptyCost : FailedCost, true);
                        if (first.BalanceAfter == 0 && state.Held == 0 && state.Balance >= first.Debit)
                            Move(oldest, state.Balance - first.Debit, first.Debit, HeldCost, true);
                    }

                    Move(oldest, first.BalanceAfter, 0, UnexplainedCost, false);
                }

                states = next
                    .OrderBy(s => s.Value.Cost * 1000 + BitOperations.PopCount(s.Key.Waiting))
                    .Take(SearchWidth)
                    .ToDictionary(s => s.Key, s => s.Value);
            }

            var result = new HashSet<OpayRow>(ReferenceEqualityComparer.Instance);
            for (var node = states.Values.MinBy(v => v.Cost).Failed; node is not null; node = node.Previous)
                result.Add(rows[node.Index]);
            return result;
        }

        public static string CategoryFor(string description, bool isDebit, string accountName)
        {
            bool Starts(string prefix) => description.StartsWith(prefix, StringComparison.OrdinalIgnoreCase);
            bool Has(string value) => description.Contains(value, StringComparison.OrdinalIgnoreCase);

            // Statements shorten long names, so match the holder's first name plus one other name.
            var names = accountName.Split(' ', StringSplitOptions.RemoveEmptyEntries);
            var mine = names.Length >= 2 && Has(names[0]) && names.Skip(1).Any(Has);

            if (LoanLenders.Find(description) is not null)
                return isDebit ? "Loan repayment" : "Loan received";

            if (isDebit)
            {
                if (Starts("Airtime")) return "Airtime";
                if (Starts("Mobile Data")) return "Mobile data";
                if (Starts("Stamp Duty") || Starts("USSD Charge") || Starts("VAT on") || Starts("SMS")
                    || Starts("Electronic Money Transfer Levy")) return "Bank charges";
                if (Starts("OPay Card Payment")) return "Card payments";
                if (Starts("Transfer to")) return mine ? "To my other accounts" : "Transfers out";
                return "Other spending";
            }

            if (Has("Interest")) return "Interest";
            if (Has("Cashback") || Has("Bonus")) return "Cashback and bonuses";
            return mine ? "From my other accounts" : "Money received";
        }
    }
}
