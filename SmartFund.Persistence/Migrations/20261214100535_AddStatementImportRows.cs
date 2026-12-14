using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SmartFund.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class AddStatementImportRows : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "StatementImportRows",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<long>(type: "bigint", nullable: false),
                    Fingerprint = table.Column<string>(type: "nvarchar(64)", maxLength: 64, nullable: false),
                    AccountNumber = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Section = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    WalletId = table.Column<long>(type: "bigint", nullable: false),
                    TransactionDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    PersonalTransactionId = table.Column<long>(type: "bigint", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_StatementImportRows", x => x.Id);
                    table.ForeignKey(
                        name: "FK_StatementImportRows_PersonalTransactions_PersonalTransactionId",
                        column: x => x.PersonalTransactionId,
                        principalTable: "PersonalTransactions",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_StatementImportRows_PersonalTransactionId",
                table: "StatementImportRows",
                column: "PersonalTransactionId");

            migrationBuilder.CreateIndex(
                name: "IX_StatementImportRows_UserId_AccountNumber",
                table: "StatementImportRows",
                columns: new[] { "UserId", "AccountNumber" });

            migrationBuilder.CreateIndex(
                name: "IX_StatementImportRows_UserId_Fingerprint",
                table: "StatementImportRows",
                columns: new[] { "UserId", "Fingerprint" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "StatementImportRows");
        }
    }
}
