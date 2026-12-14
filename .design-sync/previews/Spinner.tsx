import { Spinner, Button } from 'smartfund-web';

export const Sizes = () => (
  <div className="flex items-center gap-6">
    <Spinner className="size-4" />
    <Spinner className="size-6" />
    <Spinner className="size-8" />
  </div>
);

export const InButtons = () => (
  <div className="flex flex-wrap items-center gap-3">
    <Button disabled>
      <Spinner />
      Posting payment…
    </Button>
    <Button variant="outline" disabled>
      <Spinner />
      Reconciling wallet…
    </Button>
  </div>
);

export const WithLabel = () => (
  <div className="text-muted-foreground flex items-center gap-2 text-sm">
    <Spinner className="text-primary size-4" />
    Loading ledger entries…
  </div>
);
