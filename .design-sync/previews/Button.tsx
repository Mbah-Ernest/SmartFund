import { Button } from 'smartfund-web';

export const Variants = () => (
  <div className="flex flex-wrap items-center gap-3">
    <Button>Record Payment</Button>
    <Button variant="secondary">Save Draft</Button>
    <Button variant="outline">Export CSV</Button>
    <Button variant="ghost">Cancel</Button>
    <Button variant="link">View audit trail</Button>
    <Button variant="destructive">Void Transaction</Button>
  </div>
);

export const Sizes = () => (
  <div className="flex flex-wrap items-center gap-3">
    <Button size="sm">Small</Button>
    <Button size="default">Default</Button>
    <Button size="lg">Large</Button>
    <Button size="icon" aria-label="Add">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 5v14M5 12h14" />
      </svg>
    </Button>
  </div>
);

export const Disabled = () => (
  <div className="flex flex-wrap items-center gap-3">
    <Button disabled>Post Entry</Button>
    <Button variant="outline" disabled>
      Reconcile
    </Button>
    <Button variant="destructive" disabled>
      Delete Deal
    </Button>
  </div>
);
