import { Input } from '@/components/ui/input';

export function Default() {
  return (
    <div className="flex w-72 flex-col gap-1.5">
      <label className="text-sm leading-none font-medium" htmlFor="ds-input-default">
        Transaction description
      </label>
      <Input id="ds-input-default" defaultValue="Diesel for generator" />
    </div>
  );
}

export function Placeholder() {
  return (
    <div className="flex w-72 flex-col gap-1.5">
      <label className="text-sm leading-none font-medium" htmlFor="ds-input-placeholder">
        Amount (₦)
      </label>
      <Input id="ds-input-placeholder" type="number" min="0.01" step="0.01" placeholder="0.00" />
    </div>
  );
}

export function Types() {
  return (
    <div className="flex w-72 flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <label className="text-sm leading-none font-medium" htmlFor="ds-input-date">
          Date
        </label>
        <Input id="ds-input-date" type="date" defaultValue="2026-06-30" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm leading-none font-medium" htmlFor="ds-input-email">
          Investor email
        </label>
        <Input id="ds-input-email" type="email" defaultValue="adaeze.nwosu@example.com" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm leading-none font-medium" htmlFor="ds-input-password">
          Password
        </label>
        <Input id="ds-input-password" type="password" defaultValue="hunter2hunter2" />
      </div>
    </div>
  );
}

export function Invalid() {
  return (
    <div className="flex w-72 flex-col gap-1.5">
      <label className="text-sm leading-none font-medium" htmlFor="ds-input-invalid">
        Amount (₦)
      </label>
      <Input
        id="ds-input-invalid"
        type="number"
        defaultValue="-500"
        aria-invalid="true"
      />
      <p className="text-destructive text-sm">Amount must be greater than zero.</p>
    </div>
  );
}

export function Disabled() {
  return (
    <div className="flex w-72 flex-col gap-1.5">
      <label className="text-sm leading-none font-medium text-muted-foreground" htmlFor="ds-input-disabled">
        Wallet
      </label>
      <Input id="ds-input-disabled" disabled defaultValue="Main Spending Wallet" />
    </div>
  );
}
