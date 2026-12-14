using System;
using System.Collections.Generic;

namespace SmartFund.Application.DTOs
{
    public enum OpaySectionKind
    {
        Wallet = 1,
        Savings = 2
    }

    public sealed record OpayStatement(
        string AccountNumber,
        string AccountName,
        DateTime PeriodStart,
        DateTime PeriodEnd,
        IReadOnlyList<OpaySection> Sections);

    public sealed record OpaySection(
        OpaySectionKind Kind,
        decimal OpeningBalance,
        decimal ClosingBalance,
        decimal TotalDebit,
        int DebitCount,
        decimal TotalCredit,
        int CreditCount,
        IReadOnlyList<OpayRow> Rows);

    /// <summary>One statement line. <see cref="Time"/> is the bank's local time.</summary>
    public sealed record OpayRow(
        DateTime Time,
        string Description,
        decimal Debit,
        decimal Credit,
        decimal BalanceAfter,
        string Reference);

    public sealed record StatementImportWallet(string Name, decimal Balance, decimal? StatementClosingBalance);

    public sealed record OpayImportResult(
        int Added,
        int AlreadyImported,
        int FailedAttemptsSkipped,
        int InternalTransfers,
        int LoansAdded,
        int LoanRepayments,
        DateTime PeriodStart,
        DateTime PeriodEnd,
        IReadOnlyList<StatementImportWallet> Wallets,
        IReadOnlyList<string> Warnings);
}
