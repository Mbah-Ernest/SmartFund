using System;
using SmartFund.Domain.Exceptions;

namespace SmartFund.Domain.PersonalFinance.Entities
{
    /// <summary>Remembers one imported statement line so that re-uploads skip it.</summary>
    public sealed class StatementImportRow
    {
        public long Id { get; private set; }

        public long UserId { get; private set; }
        public string Fingerprint { get; private set; } = default!;
        public string AccountNumber { get; private set; } = default!;

        /// <summary>Which balance of the account the line belongs to, e.g. "Wallet" or "Savings".</summary>
        public string Section { get; private set; } = default!;

        public long WalletId { get; private set; }
        public DateTime TransactionDate { get; private set; }
        public long PersonalTransactionId { get; private set; }

        private StatementImportRow() { } // EF

        public static StatementImportRow Create(
            long userId,
            string fingerprint,
            string accountNumber,
            string section,
            long walletId,
            DateTime transactionDate,
            long personalTransactionId)
        {
            if (userId <= 0 || walletId <= 0 || personalTransactionId <= 0)
                throw new DomainException("UserId, WalletId and PersonalTransactionId must be positive values.");
            if (string.IsNullOrWhiteSpace(fingerprint))
                throw new DomainException("Fingerprint is required.");
            if (string.IsNullOrWhiteSpace(accountNumber) || string.IsNullOrWhiteSpace(section))
                throw new DomainException("AccountNumber and Section are required.");

            return new StatementImportRow
            {
                UserId = userId,
                Fingerprint = fingerprint,
                AccountNumber = accountNumber,
                Section = section,
                WalletId = walletId,
                TransactionDate = transactionDate.Date,
                PersonalTransactionId = personalTransactionId
            };
        }
    }
}
