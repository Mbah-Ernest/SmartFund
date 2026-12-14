using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using SmartFund.Application.Interfaces;
using SmartFund.Domain.PersonalFinance.Entities;
using SmartFund.Persistence.DbContext;

namespace SmartFund.Persistence.Repositories
{
    public sealed class StatementImportStore : IStatementImportStore
    {
        private readonly SmartFundDbContext _db;

        public StatementImportStore(SmartFundDbContext db) => _db = db;

        public async Task<HashSet<string>> GetFingerprintsAsync(long userId, string accountNumber, CancellationToken ct) =>
            (await _db.StatementImportRows
                .Where(r => r.UserId == userId && r.AccountNumber == accountNumber)
                .Select(r => r.Fingerprint)
                .ToListAsync(ct))
            .ToHashSet();

        public Task<List<ImportCoverage>> GetCoverageAsync(long userId, string accountNumber, CancellationToken ct) =>
            _db.StatementImportRows
                .Where(r => r.UserId == userId && r.AccountNumber == accountNumber)
                .GroupBy(r => new { r.Section, r.WalletId })
                .Select(g => new ImportCoverage(
                    g.Key.Section, g.Key.WalletId,
                    g.Min(r => r.TransactionDate), g.Max(r => r.TransactionDate)))
                .ToListAsync(ct);

        public async Task SaveAsync(
            long userId,
            string accountNumber,
            IReadOnlyList<PendingImport> imports,
            Func<CancellationToken, Task> alsoInSameTransaction,
            CancellationToken ct)
        {
            await using var transaction = await _db.Database.BeginTransactionAsync(ct);

            await _db.LedgerTransactions.AddRangeAsync(imports.Select(i => i.Ledger), ct);
            await _db.SaveChangesAsync(ct); // assigns ledger ids

            foreach (var import in imports)
            {
                foreach (var line in import.Lines)
                    line.Transaction.AttachLedgerTransaction(import.Ledger.Id);
            }

            var lines = imports.SelectMany(i => i.Lines).ToList();
            await _db.PersonalTransactions.AddRangeAsync(lines.Select(l => l.Transaction), ct);
            await _db.SaveChangesAsync(ct); // assigns personal transaction ids

            await _db.StatementImportRows.AddRangeAsync(lines.Select(l => StatementImportRow.Create(
                userId, l.Fingerprint, accountNumber, l.Section,
                l.Transaction.WalletId, l.Transaction.Date, l.Transaction.Id)), ct);
            await _db.SaveChangesAsync(ct);

            await alsoInSameTransaction(ct);

            await transaction.CommitAsync(ct);
        }
    }
}
