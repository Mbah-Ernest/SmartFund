import { Alert, AlertTitle, AlertDescription } from 'smartfund-web';

export const ReconciliationPosted = () => (
  <div className="w-full max-w-sm">
    <Alert>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <path d="M22 4 12 14.01l-3-3" />
      </svg>
      <AlertTitle>Reconciliation posted</AlertTitle>
      <AlertDescription>
        Adjustment of ₦42,500.00 posted to GTBank Wallet. Effective balance is
        now ₦1,284,600.00.
      </AlertDescription>
    </Alert>
  </div>
);

export const LedgerImbalance = () => (
  <div className="w-full max-w-sm">
    <Alert variant="destructive">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </svg>
      <AlertTitle>Ledger imbalance detected</AlertTitle>
      <AlertDescription>
        <p>
          Transaction SF-20260630-000117 has debits of ₦5,000,000.00 but
          credits of ₦4,850,000.00. Posting was blocked.
        </p>
      </AlertDescription>
    </Alert>
  </div>
);

export const BankSyncPaused = () => (
  <div className="w-full max-w-sm">
    <Alert>
      <AlertTitle>Bank sync paused</AlertTitle>
      <AlertDescription>
        Mono imports are temporarily disabled. Record income and expenses
        manually from the Quick Entry sheet.
      </AlertDescription>
    </Alert>
  </div>
);
