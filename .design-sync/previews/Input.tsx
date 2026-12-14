import { Input, Label } from 'smartfund-web';

export const Basic = () => (
  <div className="flex w-80 flex-col gap-2">
    <Label htmlFor="in-deal">Deal name</Label>
    <Input id="in-deal" placeholder="e.g. Lekki Duplex Deal" />
  </div>
);

export const WithValue = () => (
  <div className="flex w-80 flex-col gap-2">
    <Label htmlFor="in-amount">Amount (₦)</Label>
    <Input id="in-amount" inputMode="decimal" defaultValue="12,000,000.00" />
  </div>
);

export const Invalid = () => (
  <div className="flex w-80 flex-col gap-2">
    <Label htmlFor="in-email">Investor email</Label>
    <Input id="in-email" type="email" aria-invalid defaultValue="adaeze@gtb" />
    <p className="text-destructive text-sm">Enter a valid email address.</p>
  </div>
);

export const Disabled = () => (
  <div className="flex w-80 flex-col gap-2">
    <Label htmlFor="in-seq">Ledger sequence</Label>
    <Input id="in-seq" disabled defaultValue="SF-20260701-000118" />
    <p className="text-muted-foreground text-sm">
      Generated automatically on posting.
    </p>
  </div>
);
