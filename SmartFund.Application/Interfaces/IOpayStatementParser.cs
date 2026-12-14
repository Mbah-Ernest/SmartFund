using System.IO;
using SmartFund.Application.DTOs;

namespace SmartFund.Application.Interfaces
{
    /// <summary>Reads an OPay PDF statement with plain code; nothing leaves the server.</summary>
    public interface IOpayStatementParser
    {
        OpayStatement Parse(Stream pdf);
    }
}
