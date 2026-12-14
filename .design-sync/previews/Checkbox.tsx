import { Checkbox, Label } from 'smartfund-web';

export const States = () => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center gap-2">
      <Checkbox id="cb-unchecked" />
      <Label htmlFor="cb-unchecked">Notify investor on posting</Label>
    </div>
    <div className="flex items-center gap-2">
      <Checkbox id="cb-checked" defaultChecked />
      <Label htmlFor="cb-checked">Include in audit trail</Label>
    </div>
    <div className="flex items-center gap-2">
      <Checkbox id="cb-disabled" disabled />
      <Label htmlFor="cb-disabled">Auto-reconcile (coming soon)</Label>
    </div>
    <div className="flex items-center gap-2">
      <Checkbox id="cb-disabled-checked" disabled defaultChecked />
      <Label htmlFor="cb-disabled-checked">Double-entry enforced</Label>
    </div>
  </div>
);

export const ExportOptions = () => (
  <div className="flex w-80 flex-col gap-3">
    <p className="text-sm font-medium">Include in ledger export</p>
    <div className="flex items-start gap-2">
      <Checkbox id="exp-tranches" defaultChecked />
      <div className="grid gap-1">
        <Label htmlFor="exp-tranches">Tranche payments</Label>
        <p className="text-muted-foreground text-sm">
          All investor tranche inflows for Lekki Duplex Deal
        </p>
      </div>
    </div>
    <div className="flex items-start gap-2">
      <Checkbox id="exp-adjustments" />
      <div className="grid gap-1">
        <Label htmlFor="exp-adjustments">Reconciliation adjustments</Label>
        <p className="text-muted-foreground text-sm">
          Wallet drift entries posted via reconcile
        </p>
      </div>
    </div>
  </div>
);

export const TermsConsent = () => (
  <div className="flex w-80 items-start gap-2">
    <Checkbox id="cb-terms" defaultChecked />
    <Label htmlFor="cb-terms" className="leading-snug font-normal">
      I confirm the ₦2,500,000 tranche details match the signed investor
      agreement.
    </Label>
  </div>
);
