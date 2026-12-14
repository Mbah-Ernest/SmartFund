using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using SmartFund.Domain.Entities;
using SmartFund.Domain.PersonalFinance.Entities;

namespace SmartFund.Application.Interfaces
{
    /// <summary>What has already been imported for one balance of a statement account.</summary>
    public sealed record ImportCoverage(string Section, long WalletId, DateTime First, DateTime Last);

    public sealed record PendingImportLine(PersonalTransaction Transaction, string Fingerprint, string Section);

    /// <summary>One ledger movement and the personal transaction line(s) that describe it.</summary>
    public sealed record PendingImport(LedgerTransaction Ledger, IReadOnlyList<PendingImportLine> Lines);

    public interface IStatementImportStore
    {
        Task<HashSet<string>> GetFingerprintsAsync(long userId, string accountNumber, CancellationToken ct);

        Task<List<ImportCoverage>> GetCoverageAsync(long userId, string accountNumber, CancellationToken ct);

        /// <summary>Saves everything, including pending changes to tracked entities, or nothing.</summary>
        Task SaveAsync(
            long userId,
            string accountNumber,
            IReadOnlyList<PendingImport> imports,
            Func<CancellationToken, Task> alsoInSameTransaction,
            CancellationToken ct);
    }
}
