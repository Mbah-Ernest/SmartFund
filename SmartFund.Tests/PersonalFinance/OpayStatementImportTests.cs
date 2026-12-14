using System;
using System.Collections.Generic;
using System.Linq;
using FluentAssertions;
using SmartFund.Application.DTOs;
using SmartFund.Application.Services.PersonalFinance;
using SmartFund.Domain.PersonalFinance.Enums;
using SmartFund.Infrastructure.Pdf;
using Xunit;

namespace SmartFund.Tests.PersonalFinance
{
    // All names, numbers and amounts here are invented.
    public sealed class OpayStatementImportTests
    {
        private static readonly DateTime Day = new(2025, 3, 1, 9, 0, 0);

        private static OpayRow Row(int second, decimal debit, decimal credit, decimal balance, string reference, string description = "Airtime") =>
            new(Day.AddSeconds(second), description, debit, credit, balance, reference);

        private static OpaySection Section(OpaySectionKind kind, decimal opening, decimal totalDebit, decimal totalCredit, params OpayRow[] rows) =>
            new(kind, opening, 0, totalDebit, rows.Count(r => r.Debit > 0), totalCredit, rows.Count(r => r.Credit > 0), rows);

        private static OpayStatement Statement(params OpaySection[] sections) =>
            new("0000000000", "ADA TEST PERSON", new DateTime(2025, 3, 1), new DateTime(2025, 3, 31), sections);

        [Fact]
        public void Plan_LeavesOutAFailedAttemptThatWasRetried()
        {
            var statement = Statement(Section(OpaySectionKind.Wallet, 1000, 400, 0,
                Row(0, 400, 0, 0, "A1"),
                Row(16, 400, 0, 600, "A2")));

            var plan = OpayImportPlanner.Plan(1, statement);

            plan.FailedAttempts.Should().Be(1);
            plan.Entries.Should().ContainSingle().Which.Leg.Row.Reference.Should().Be("A2");
            plan.Warnings.Should().BeEmpty();
        }

        [Fact]
        public void Plan_LeavesOutAPaymentWhoseMoneyWasReturned_EvenWhenTheReturnChainsFirst()
        {
            var statement = Statement(Section(OpaySectionKind.Wallet, 0, 210, 430,
                Row(0, 220, 0, 220, "A1"),
                Row(4, 0, 220, 220, "W1", "Withdrawal and Payment"),
                Row(6, 220, 0, 0, "W2", "Withdrawal Payout Returned"),
                Row(13, 210, 0, 0, "A2"),
                Row(18, 0, 210, 210, "W3", "Withdrawal and Payment")));

            var plan = OpayImportPlanner.Plan(1, statement);

            plan.FailedAttempts.Should().Be(1);
            plan.Entries.Select(e => e.Leg.Row.Reference).Should().NotContain("A1").And.Contain("A2");
        }

        [Fact]
        public void Plan_LeavesOutAPaymentThatHeldTheMoneyAndGaveItBack()
        {
            var statement = Statement(Section(OpaySectionKind.Wallet, 3882, 3800, 0,
                Row(0, 2100, 0, 0, "A1"),
                Row(700, 1200, 0, 582, "A2"),
                Row(2700, 2600, 0, 82, "A3")));

            var plan = OpayImportPlanner.Plan(1, statement);

            plan.FailedAttempts.Should().Be(1);
            plan.Entries.Select(e => e.Leg.Row.Reference).Should().Equal("A2", "A3");
            plan.Warnings.Should().BeEmpty();
        }

        [Fact]
        public void Plan_KeepsAPaymentThatTrulyEmptiesTheWallet()
        {
            var statement = Statement(Section(OpaySectionKind.Wallet, 400, 400, 0, Row(0, 400, 0, 0, "A1")));

            var plan = OpayImportPlanner.Plan(1, statement);

            plan.FailedAttempts.Should().Be(0);
            plan.Entries.Should().ContainSingle();
        }

        [Fact]
        public void Plan_TreatsWalletAndSavingsRowsWithOneReferenceAsATransfer()
        {
            var statement = Statement(
                Section(OpaySectionKind.Wallet, 500, 500, 0, Row(0, 500, 0, 0, "S1", "Auto-save to OWealth Balance")),
                Section(OpaySectionKind.Savings, 0, 0, 500, Row(0, 0, 500, 500, "S1", "Auto-save to OWealth Balance")));

            var plan = OpayImportPlanner.Plan(1, statement);

            plan.Entries.Should().BeEmpty();
            var transfer = plan.Transfers.Should().ContainSingle().Subject;
            transfer.From.Section.Should().Be(OpaySectionKind.Wallet);
            transfer.To.Section.Should().Be(OpaySectionKind.Savings);
            transfer.Amount.Should().Be(500);
        }

        [Fact]
        public void Plan_GivesTheSameRowTheSameFingerprintInAnotherStatement_AndIdenticalRowsDifferentOnes()
        {
            var one = Row(0, 100, 0, 900, "R1");
            var first = OpayImportPlanner.Plan(1, Statement(Section(OpaySectionKind.Wallet, 1000, 200, 0, one, one with { BalanceAfter = 800 })));
            var second = OpayImportPlanner.Plan(1, Statement(Section(OpaySectionKind.Wallet, 1000, 100, 0, one)));

            var fingerprints = first.Entries.Select(e => e.Leg.Fingerprint).ToList();
            fingerprints.Should().OnlyHaveUniqueItems().And.HaveCount(2);
            second.Entries.Single().Leg.Fingerprint.Should().Be(fingerprints[0]);
        }

        [Theory]
        [InlineData("Airtime | 0800 | MTN", true, "Airtime")]
        [InlineData("Stamp Duty", true, "Bank charges")]
        [InlineData("Transfer to SOMEONE ELSE | Some Bank", true, "Transfers out")]
        [InlineData("Transfer to ADA PERSON | Some Bank", true, "To my other accounts")]
        [InlineData("Transfer from SOMEONE ELSE", false, "Money received")]
        [InlineData("OWealth Interest Earned", false, "Interest")]
        [InlineData("Transfer from EaseMoni(OPay MFB) | OPay", false, "Loan received")]
        [InlineData("EaseMoni loan repayment", true, "Loan repayment")]
        [InlineData("Transfer to ADA PERSON | Branch International Finance Company Limited", true, "Loan repayment")]
        [InlineData("Transfer to ADA PERSON | CREDIT DIRECT LIMITED", true, "To my other accounts")]
        public void CategoryFor_SortsCommonDescriptions(string description, bool isDebit, string expected) =>
            OpayImportPlanner.CategoryFor(description, isDebit, "ADA TEST PERSON").Should().Be(expected);

        [Fact]
        public void ParsePages_JoinsADescriptionSplitAcrossPages_AndIgnoresTheNextHeading()
        {
            var first = new List<PdfWord>
            {
                new(56, 760, "Account"), new(90, 760, "Name"), new(120, 760, "Account"), new(160, 760, "Number")
            };
            void Add(List<PdfWord> page, double y, double x, string text) => page.Add(new PdfWord(x, y, text));
            Add(first, 750, 56, "ADA"); Add(first, 750, 80, "0000000000");
            Add(first, 740, 56, "Period: 01 Mar 2025 - 31 Mar 2025");
            Add(first, 730, 56, "Wallet Account");
            Add(first, 720, 56, "Opening Balance Total Debit Debit Count");
            Add(first, 710, 56, "₦1,000.00 ₦400.00 1");
            Add(first, 700, 56, "Closing Balance Total Credit Credit Count");
            Add(first, 690, 56, "₦600.00 ₦0.00 0");
            Add(first, 680, 56, "Trans. Time");
            Add(first, 100, 164, "Transfer to SOMEONE |");

            var second = new List<PdfWord>();
            Add(second, 750, 56, "02 Mar 2025 09:00:00"); Add(second, 750, 164, "Some Bank");
            Add(second, 750, 290, "400.00"); Add(second, 750, 331, "--"); Add(second, 750, 372, "600.00"); Add(second, 750, 461, "R1");
            Add(second, 720, 164, "Period: 01 Mar 2025 - 31 Mar 2025");

            var statement = OpayStatementParser.ParsePages(new[] { first, second });

            statement.Sections.Single().Rows.Single().Description.Should().Be("Transfer to SOMEONE | Some Bank");
        }

        [Fact]
        public void ParsePages_ReadsAWrappedDescriptionAndTheSummary()
        {
            var words = new List<PdfWord>();
            void Line(double y, params (double X, string Text)[] cells)
            {
                foreach (var (x, text) in cells)
                {
                    var offset = 0d;
                    foreach (var part in text.Split(' '))
                    {
                        words.Add(new PdfWord(x + offset, y, part));
                        offset += part.Length * 3.5 + 3;
                    }
                }
            }

            Line(760, (56, "Account Name Account Number"));
            Line(750, (56, "ADA TEST PERSON 0000000000"));
            Line(740, (56, "Period: 01 Mar 2025 - 31 Mar 2025"));
            Line(730, (56, "Wallet Account"));
            Line(720, (56, "Opening Balance Total Debit Debit Count"));
            Line(710, (56, "₦1,000.00 ₦400.00 1"));
            Line(700, (56, "Closing Balance Total Credit Credit Count"));
            Line(690, (56, "₦600.00 ₦0.00 0"));
            Line(680, (56, "Trans. Time"), (164, "Description"));
            Line(670, (164, "Transfer to SOMEONE ELSE |"));
            Line(665.3, (56, "02 Mar 2025 09:00:00"), (123, "02 Mar 2025"), (290, "400.00"), (331, "--"), (372, "600.00"), (420, "Mobile"), (461, "R1"));
            Line(660.6, (164, "Some Bank"));

            var statement = OpayStatementParser.ParsePages(new[] { words });

            statement.AccountNumber.Should().Be("0000000000");
            var section = statement.Sections.Single();
            section.OpeningBalance.Should().Be(1000);
            var row = section.Rows.Single();
            row.Description.Should().Be("Transfer to SOMEONE ELSE | Some Bank");
            row.Debit.Should().Be(400);
            row.BalanceAfter.Should().Be(600);
            row.Reference.Should().Be("R1");
        }
    }
}
