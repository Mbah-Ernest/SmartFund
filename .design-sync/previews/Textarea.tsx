import { Label, Textarea } from 'smartfund-web';

export const Basic = () => (
  <div className="flex w-80 flex-col gap-2">
    <Label htmlFor="ta-memo">Transaction memo</Label>
    <Textarea
      id="ta-memo"
      placeholder="e.g. Weekly groceries at Shoprite Ikeja"
    />
  </div>
);

export const WithValue = () => (
  <div className="flex w-80 flex-col gap-2">
    <Label htmlFor="ta-notes">Deal notes</Label>
    <Textarea
      id="ta-notes"
      defaultValue={
        'Investor Adaeze Okonkwo confirmed second tranche of ₦2,500,000 ' +
        'via GTBank transfer. Awaiting bank statement to reconcile.'
      }
    />
  </div>
);

export const Invalid = () => (
  <div className="flex w-80 flex-col gap-2">
    <Label htmlFor="ta-reason">Void reason</Label>
    <Textarea id="ta-reason" aria-invalid placeholder="Explain why this ledger entry is being voided" />
    <p className="text-destructive text-sm">
      A reason is required to void a posted entry.
    </p>
  </div>
);

export const Disabled = () => (
  <div className="flex w-80 flex-col gap-2">
    <Label htmlFor="ta-audit">Audit summary</Label>
    <Textarea
      id="ta-audit"
      disabled
      defaultValue="Posted by admin on 01 Jul 2026 — SF-20260701-000118. Entries balanced: ₦2,500,000 Dr / ₦2,500,000 Cr."
    />
  </div>
);
