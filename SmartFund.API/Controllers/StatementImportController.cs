using System.IO;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using SmartFund.API.Infrastructure;
using SmartFund.Application.Services.PersonalFinance;
using SmartFund.Domain.Exceptions;

namespace SmartFund.API.Controllers;

[ApiController]
[Authorize]
[Route("api/statements")]
public sealed class StatementImportController : SmartFundControllerBase
{
    private const long MaxBytes = 15 * 1024 * 1024;

    private readonly OpayStatementImportService _opay;

    public StatementImportController(OpayStatementImportService opay) => _opay = opay;

    /// <summary>Imports an OPay PDF statement. Lines imported earlier are skipped.</summary>
    [HttpPost("opay")]
    [RequestSizeLimit(MaxBytes)]
    public async Task<IActionResult> ImportOpay(IFormFile? file, CancellationToken ct)
    {
        if (file is null || file.Length == 0)
            throw new DomainException("Choose a statement file to upload.");
        if (file.Length > MaxBytes)
            throw new DomainException("The file is larger than 15 MB. Request a statement for a shorter period.");

        await using var buffer = new MemoryStream();
        await file.CopyToAsync(buffer, ct);
        buffer.Position = 0;

        var result = await _opay.ImportAsync(GetCurrentUserId(), buffer, ct);

        return Ok(new
        {
            result.Added,
            result.AlreadyImported,
            result.FailedAttemptsSkipped,
            result.InternalTransfers,
            result.LoansAdded,
            result.LoanRepayments,
            result.PeriodStart,
            result.PeriodEnd,
            result.Wallets,
            result.Warnings
        });
    }
}
