using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using SmartFund.Application.DTOs;
using SmartFund.Application.Interfaces;
using SmartFund.Domain.Entities;
using SmartFund.Domain.Enums;
using SmartFund.Domain.PersonalBudget.Entities;
using SmartFund.Domain.PersonalBudget.Enums;
using SmartFund.Domain.PersonalFinance.Entities;
using SmartFund.Domain.PersonalFinance.Enums;
using SmartFund.Domain.ValueObjects;

namespace SmartFund.Application.Services.PersonalFinance
{
    public sealed class OpayStatementImportService
    {
        private readonly IOpayStatementParser _parser;
        private readonly IStatementImportStore _store;
        private readonly IPersonalWalletRepository _walletRepo;
        private readonly IPersonalWalletService _walletService;
        private readonly IPersonalCategoryRepository _categoryRepo;
        private readonly IBankCategorizationRuleRepository _ruleRepo;
        private readonly ILedgerAccountRepository _accountRepo;
        private readonly IPersonalBudgetRepository _budgetRepo;
        private readonly IPersonalBudgetTrackingRepository _trackingRepo;
        private const string LoanMarker = "From OPay statement";

        private readonly IPersonalDebtRepository _debtRepo;
        private readonly CategorizationEngine _rules;
        private readonly IAuditService _audit;

        public OpayStatementImportService(
            IOpayStatementParser parser,
            IStatementImportStore store,
            IPersonalWalletRepository walletRepo,
            IPersonalWalletService walletService,
            IPersonalCategoryRepository categoryRepo,
            IBankCategorizationRuleRepository ruleRepo,
            ILedgerAccountRepository accountRepo,
            IPersonalBudgetRepository budgetRepo,
            IPersonalBudgetTrackingRepository trackingRepo,
            IPersonalDebtRepository debtRepo,
            CategorizationEngine rules,
            IAuditService audit)
        {
            _debtRepo = debtRepo;
            _parser = parser;
            _store = store;
            _walletRepo = walletRepo;
            _walletService = walletService;
            _categoryRepo = categoryRepo;
            _ruleRepo = ruleRepo;
            _accountRepo = accountRepo;
            _budgetRepo = budgetRepo;
            _trackingRepo = trackingRepo;
            _rules = rules;
            _audit = audit;
        }

        public async Task<OpayImportResult> ImportAsync(long userId, Stream pdf, CancellationToken ct)
        {
            var statement = _parser.Parse(pdf);
            var account = statement.AccountNumber;
            var plan = OpayImportPlanner.Plan(userId, statement);
            var warnings = plan.Warnings.ToList();

            var known = await _store.GetFingerprintsAsync(userId, account, ct);
            var coverage = await _store.GetCoverageAsync(userId, account, ct);
            AddGapWarning(statement, coverage, warnings);

            var entries = plan.Entries.Where(e => !known.Contains(e.Leg.Fingerprint)).ToList();
            var transfers = plan.Transfers
                .Where(t => !known.Contains(t.From.Fingerprint) && !known.Contains(t.To.Fingerprint))
                .ToList();

            var wallets = await GetOrCreateWalletsAsync(userId, statement, coverage, ct);
            var categories = await _categoryRepo.ListByUserAsync(userId, ct);
            var userRules = (await _ruleRepo.ListActiveByUserAsync(userId, ct)).OrderBy(r => r.Priority).ToList();

            var imports = new List<(DateTime Time, PendingImport Import)>(entries.Count + transfers.Count);
            var expenses = new List<(long CategoryId, DateTime Date, decimal Amount)>();

            if (entries.Count > 0)
            {
                var incomeAccount = await GetOrCreateAccountAsync(AccountType.Revenue, $"Personal Finance Income [u:{userId}]", ct);
                var expenseAccount = await GetOrCreateAccountAsync(AccountType.Expense, $"Personal Finance Expenses [u:{userId}]", ct);

                foreach (var entry in entries)
                {
                    var wallet = wallets[entry.Leg.Section];
                    var description = Describe(entry.Leg.Row);
                    var category = MatchUserRule(userRules, categories, entry, description)
                        ?? await GetOrCreateCategoryAsync(userId, categories, entry.Category, entry.Type, ct);

                    var ledger = LedgerTransaction.CreateDraft(
                        Truncate($"OPay {entry.Type.ToString().ToLowerInvariant()} ({category.Name}): {description}"),
                        ReferenceType.Personal, wallet.Id);

                    var amount = Money.NGN(entry.Amount);
                    if (entry.Type == PersonalTransactionType.Income)
                    {
                        ledger.AddDebit(wallet.LedgerAccountId, amount);
                        ledger.AddCredit(incomeAccount, amount);
                    }
                    else
                    {
                        ledger.AddDebit(expenseAccount, amount);
                        ledger.AddCredit(wallet.LedgerAccountId, amount);
                        expenses.Add((category.Id, entry.Leg.Row.Time.Date, entry.Amount));
                    }

                    var tx = PersonalTransaction.Create(userId, wallet.Id, category.Id, entry.Amount, entry.Type,
                        entry.Leg.Row.Time.Date, description, TransactionSource.BankSync);

                    imports.Add((entry.Leg.Row.Time, new PendingImport(ledger,
                        [new PendingImportLine(tx, entry.Leg.Fingerprint, entry.Leg.Section.ToString())])));
                }
            }

            foreach (var transfer in transfers)
            {
                var from = wallets[transfer.From.Section];
                var to = wallets[transfer.To.Section];

                var ledger = LedgerTransaction.CreateDraft(
                    Truncate($"Personal transfer: {from.Name} -> {to.Name}"), ReferenceType.Personal, from.Id);
                ledger.AddDebit(to.LedgerAccountId, Money.NGN(transfer.Amount));
                ledger.AddCredit(from.LedgerAccountId, Money.NGN(transfer.Amount));

                var outTx = PersonalTransaction.Create(userId, from.Id, null, transfer.Amount,
                    PersonalTransactionType.Transfer, transfer.From.Row.Time.Date, $"Transfer to {to.Name}", TransactionSource.BankSync);
                var inTx = PersonalTransaction.Create(userId, to.Id, null, transfer.Amount,
                    PersonalTransactionType.Transfer, transfer.To.Row.Time.Date, $"Transfer from {from.Name}", TransactionSource.BankSync);

                imports.Add((transfer.From.Row.Time, new PendingImport(ledger,
                [
                    new PendingImportLine(outTx, transfer.From.Fingerprint, transfer.From.Section.ToString()),
                    new PendingImportLine(inTx, transfer.To.Fingerprint, transfer.To.Section.ToString())
                ])));
            }

            await ApplyToBudgetsAsync(userId, expenses, ct);
            SetOpeningBalances(statement, wallets);

            // Also persists the budget and opening-balance changes above, in the same transaction.
            // Saved oldest first: the ledger view orders same-day entries by id.
            var loansAdded = 0;
            var loanRepayments = 0;
            await _store.SaveAsync(userId, account, imports.OrderBy(i => i.Time).Select(i => i.Import).ToList(),
                async token => (loansAdded, loanRepayments) = await TrackLoansAsync(userId, entries, warnings, token), ct);

            var walletResults = new List<StatementImportWallet>();
            foreach (var section in statement.Sections)
            {
                var wallet = wallets[section.Kind];
                var balance = await _walletService.GetWalletBalanceAsync(wallet.Id, ct);
                var isLatest = !coverage.Any(c => c.WalletId == wallet.Id && c.Last > statement.PeriodEnd);
                walletResults.Add(new StatementImportWallet(wallet.Name, balance, isLatest ? section.ClosingBalance : null));

                if (isLatest && balance != section.ClosingBalance)
                {
                    warnings.Add(
                        $"{wallet.Name} shows ₦{balance:N2}, but the statement ends at ₦{section.ClosingBalance:N2}. " +
                        "A period may be missing, or the wallet has other entries.");
                }
            }

            var added = imports.Sum(i => i.Import.Lines.Count);
            var planned = plan.Entries.Count + plan.Transfers.Count * 2;

            await _audit.RecordAsync(AuditCategory.PersonalFinance, "ImportOpayStatement",
                $"Imported {added} OPay statement lines ({statement.PeriodStart:dd MMM yyyy} to {statement.PeriodEnd:dd MMM yyyy}); " +
                $"{planned - added} already present.", null, ct);

            return new OpayImportResult(
                added, planned - added, plan.FailedAttempts, transfers.Count, loansAdded, loanRepayments,
                statement.PeriodStart, statement.PeriodEnd, walletResults, warnings);
        }

        /// <summary>
        /// Money from a loan app opens a debt and money paid to it pays the debt down. The statement
        /// does not show what is due, so anything repaid above the amount received counts as interest.
        /// </summary>
        private async Task<(int Added, int Repayments)> TrackLoansAsync(
            long userId, List<PlannedEntry> entries, List<string> warnings, CancellationToken ct)
        {
            var events = entries
                .Select(e => (Lender: LoanLenders.Find(e.Leg.Row.Description), Entry: e))
                .Where(e => e.Lender is not null)
                .OrderBy(e => e.Entry.Leg.Row.Time)
                .ToList();
            if (events.Count == 0) return (0, 0);

            var debts = await _debtRepo.ListByUserAsync(userId, ct);
            var added = 0;
            var repayments = 0;
            var unmatched = 0m;

            foreach (var (lender, entry) in events)
            {
                var date = entry.Leg.Row.Time.Date;

                if (entry.Type == PersonalTransactionType.Income)
                {
                    var debt = PersonalDebt.Create(userId, lender!, entry.Amount, entry.Amount, date.AddDays(30),
                        $"{LoanMarker}: borrowed {date:dd MMM yyyy}. Check the due date and any interest.");
                    await _debtRepo.AddAsync(debt, ct);
                    await _debtRepo.SaveChangesAsync(ct); // a payment needs the debt's id
                    debts.Add(debt);
                    added++;
                    continue;
                }

                var mine = debts
                    .Where(d => d.CreditorName == lender && d.Status != DebtStatus.Forgiven
                        && d.Description?.StartsWith(LoanMarker, StringComparison.Ordinal) == true)
                    .OrderBy(d => d.Id)
                    .ToList();
                if (mine.Count == 0)
                {
                    unmatched += entry.Amount;
                    continue;
                }

                var open = mine.Where(d => d.Status == DebtStatus.Active).ToList();
                if (open.Count == 0) open.Add(mine[^1]);

                var left = entry.Amount;
                foreach (var debt in open)
                {
                    if (left <= 0) break;

                    if (ReferenceEquals(debt, open[^1]) && left > debt.RemainingBalance)
                        debt.UpdateDetails(debt.CreditorName, debt.TotalAmountDue + (left - debt.RemainingBalance), debt.DueDate, debt.Description);

                    var payment = Math.Min(left, debt.RemainingBalance);
                    debt.RecordPayment(payment, date, LoanMarker);
                    left -= payment;
                }
                repayments++;
            }

            await _debtRepo.SaveChangesAsync(ct);

            if (unmatched > 0)
                warnings.Add($"₦{unmatched:N2} of loan repayments had no matching loan in your statements, probably borrowed before they start.");
            var stillOpen = debts.Count(d => d.Status == DebtStatus.Active && d.Description?.StartsWith(LoanMarker, StringComparison.Ordinal) == true);
            if (stillOpen > 0)
                warnings.Add($"{stillOpen} loan(s) still show as owing. If you paid from another account, record that on the Debts page.");

            return (added, repayments);
        }

        private static void AddGapWarning(OpayStatement statement, List<ImportCoverage> coverage, List<string> warnings)
        {
            if (coverage.Count == 0) return;

            var first = coverage.Min(c => c.First);
            var last = coverage.Max(c => c.Last);

            if (statement.PeriodStart > last.AddDays(1))
                warnings.Add($"Nothing is imported between {last:dd MMM yyyy} and {statement.PeriodStart:dd MMM yyyy}. Upload a statement for that period.");
            if (statement.PeriodEnd < first.AddDays(-1))
                warnings.Add($"Nothing is imported between {statement.PeriodEnd:dd MMM yyyy} and {first:dd MMM yyyy}. Upload a statement for that period.");
        }

        private async Task<Dictionary<OpaySectionKind, PersonalWallet>> GetOrCreateWalletsAsync(
            long userId, OpayStatement statement, List<ImportCoverage> coverage, CancellationToken ct)
        {
            var result = new Dictionary<OpaySectionKind, PersonalWallet>();
            var last4 = statement.AccountNumber[^4..];
            var existing = await _walletRepo.ListByUserAsync(userId, ct);

            foreach (var section in statement.Sections)
            {
                var name = section.Kind == OpaySectionKind.Wallet ? $"OPay {last4}" : $"OPay Savings {last4}";

                // Prefer the wallet used last time, so renaming it does not split the history.
                var previous = coverage.FirstOrDefault(c => c.Section == section.Kind.ToString());

                result[section.Kind] =
                    existing.FirstOrDefault(w => w.Id == previous?.WalletId)
                    ?? existing.FirstOrDefault(w => string.Equals(w.Name, name, StringComparison.OrdinalIgnoreCase))
                    ?? await _walletService.CreateWalletAsync(userId, name, "NGN", ct);
            }

            return result;
        }

        // The wallet opens where the earliest statement opens.
        private static void SetOpeningBalances(OpayStatement statement, Dictionary<OpaySectionKind, PersonalWallet> wallets)
        {
            foreach (var section in statement.Sections)
            {
                var wallet = wallets[section.Kind];
                if (wallet.OpeningBalanceDate is null || statement.PeriodStart < wallet.OpeningBalanceDate.Value.Date)
                    wallet.SetOpeningBalance(section.OpeningBalance, statement.PeriodStart);
            }
        }

        private PersonalCategory? MatchUserRule(
            List<BankCategorizationRule> rules, List<PersonalCategory> categories, PlannedEntry entry, string description)
        {
            if (rules.Count == 0) return null;

            // The rule engine works on bank imports; this one is only for matching and is never saved.
            var probe = BankImportedTransaction.Create(
                1, "probe", "probe", 1,
                entry.Type == PersonalTransactionType.Income ? "credit" : "debit",
                description, description.ToUpperInvariant(), null, entry.Leg.Row.Time, DateTime.UtcNow,
                false, false, null);

            var rule = _rules.FindMatch(probe, rules.Where(r => r.TransactionType == entry.Type).ToList());
            return rule is null ? null : categories.FirstOrDefault(c => c.Id == rule.CategoryId);
        }

        private async Task<PersonalCategory> GetOrCreateCategoryAsync(
            long userId, List<PersonalCategory> categories, string name, PersonalTransactionType type, CancellationToken ct)
        {
            var categoryType = type == PersonalTransactionType.Income ? PersonalCategoryType.Income : PersonalCategoryType.Expense;

            var category = categories.FirstOrDefault(c =>
                c.Type == categoryType && string.Equals(c.Name, name, StringComparison.OrdinalIgnoreCase));
            if (category is not null) return category;

            category = PersonalCategory.Create(userId, name, categoryType);
            await _categoryRepo.AddAsync(category, ct);
            await _categoryRepo.SaveChangesAsync(ct);
            categories.Add(category);
            return category;
        }

        private async Task ApplyToBudgetsAsync(
            long userId, List<(long CategoryId, DateTime Date, decimal Amount)> expenses, CancellationToken ct)
        {
            foreach (var group in expenses.GroupBy(e => (e.CategoryId, e.Date.Year, e.Date.Month)))
            {
                var budget = await _budgetRepo.GetByCategoryForUserAsync(userId, group.Key.CategoryId, BudgetPeriod.Monthly, ct);
                if (budget is null) continue;

                var tracking = await _trackingRepo.GetAsync(budget.Id, group.Key.Year, group.Key.Month, ct);
                if (tracking is null)
                {
                    tracking = BudgetTracking.CreateForPeriod(budget.Id, group.Key.Year, group.Key.Month, budget.Amount);
                    await _trackingRepo.AddAsync(tracking, ct);
                }

                tracking.ApplyExpense(group.Sum(e => e.Amount), budget.Amount);
            }
        }

        private async Task<long> GetOrCreateAccountAsync(AccountType type, string name, CancellationToken ct)
        {
            var existing = (await _accountRepo.ListAsync(ct)).FirstOrDefault(a => a.Type == type && a.Name == name);
            if (existing is not null) return existing.Id;

            var account = LedgerAccount.Create(name, type, ReferenceType.Personal);
            await _accountRepo.AddAsync(account, ct);
            await _accountRepo.SaveChangesAsync(ct);
            return account.Id;
        }

        private static string Describe(OpayRow row) =>
            Truncate(string.IsNullOrWhiteSpace(row.Description) ? "OPay transaction" : row.Description, 400);

        private static string Truncate(string value, int length = 500) =>
            value.Length <= length ? value : value[..length];
    }
}
