import { Checkbox, Input, Label } from 'smartfund-web';

export const WithInput = () => (
  <div className="flex w-80 flex-col gap-2">
    <Label htmlFor="lb-wallet">Wallet name</Label>
    <Input id="lb-wallet" placeholder="e.g. GTBank Current" />
  </div>
);

export const RequiredMarker = () => (
  <div className="flex w-80 flex-col gap-2">
    <Label htmlFor="lb-principal">
      Principal amount (₦)
      <span className="text-destructive">*</span>
    </Label>
    <Input id="lb-principal" inputMode="decimal" placeholder="500,000.00" />
  </div>
);

export const WithCheckbox = () => (
  <div className="flex items-center gap-2">
    <Checkbox id="lb-recurring" defaultChecked />
    <Label htmlFor="lb-recurring">Recurring monthly budget entry</Label>
  </div>
);

export const DisabledPeer = () => (
  <div className="flex items-center gap-2">
    <Checkbox id="lb-locked" disabled defaultChecked />
    <Label htmlFor="lb-locked">Posted entries are immutable</Label>
  </div>
);
