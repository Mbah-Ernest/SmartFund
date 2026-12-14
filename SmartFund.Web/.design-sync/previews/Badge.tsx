import { Badge } from '@/components/ui/badge';

export function Variants() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="default">Posted</Badge>
      <Badge variant="secondary">Pending</Badge>
      <Badge variant="destructive">Overdue</Badge>
      <Badge variant="outline">Synced</Badge>
    </div>
  );
}

export function TransactionStatuses() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="default">Disbursed</Badge>
      <Badge variant="secondary">Awaiting approval</Badge>
      <Badge variant="destructive">Failed</Badge>
      <Badge variant="outline">Reconciled</Badge>
    </div>
  );
}
