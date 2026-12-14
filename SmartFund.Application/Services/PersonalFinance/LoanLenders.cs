using System;
using System.Linq;

namespace SmartFund.Application.Services.PersonalFinance
{
    /// <summary>Loan apps recognised in statement descriptions. Savings apps are deliberately not listed.</summary>
    public static class LoanLenders
    {
        private static readonly (string Text, string Name)[] Known =
        [
            ("EaseMoni", "EaseMoni"),
            ("OKash", "OKash"),
            ("Branch International", "Branch")
        ];

        public static string? Find(string description) =>
            Known.FirstOrDefault(k => description.Contains(k.Text, StringComparison.OrdinalIgnoreCase)).Name;
    }
}
