using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SmartFund.Domain.PersonalFinance.Entities;

namespace SmartFund.Persistence.Configurations.PersonalFinance
{
    public sealed class StatementImportRowConfiguration : IEntityTypeConfiguration<StatementImportRow>
    {
        public void Configure(EntityTypeBuilder<StatementImportRow> builder)
        {
            builder.ToTable("StatementImportRows");
            builder.HasKey(x => x.Id);

            builder.Property(x => x.Fingerprint).HasMaxLength(64).IsRequired();
            builder.Property(x => x.AccountNumber).HasMaxLength(20).IsRequired();
            builder.Property(x => x.Section).HasMaxLength(20).IsRequired();

            builder.HasIndex(x => new { x.UserId, x.Fingerprint }).IsUnique();
            builder.HasIndex(x => new { x.UserId, x.AccountNumber });

            // Deleting the transaction (e.g. a finance reset) lets the line be imported again.
            builder.HasOne<PersonalTransaction>()
                .WithMany()
                .HasForeignKey(x => x.PersonalTransactionId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
