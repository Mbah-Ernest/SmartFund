import { Plus, Trash2, Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Variants() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="default">Approve Loan</Button>
      <Button variant="secondary">Save Draft</Button>
      <Button variant="outline">Cancel</Button>
      <Button variant="destructive">Delete Goal</Button>
      <Button variant="ghost">Skip</Button>
      <Button variant="link">View transaction details</Button>
    </div>
  );
}

export function Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Add transaction</Button>
      <Button size="default">Add transaction</Button>
      <Button size="lg">Add transaction</Button>
      <Button size="icon" aria-label="Add">
        <Plus />
      </Button>
    </div>
  );
}

export function WithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>
        <Plus /> New Tranche
      </Button>
      <Button variant="outline">
        <Download /> Export Statement
      </Button>
      <Button variant="destructive">
        <Trash2 /> Remove Wallet
      </Button>
    </div>
  );
}

export function States() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button disabled>Disbursing…</Button>
      <Button disabled variant="outline">
        <Loader2 className="animate-spin" /> Processing
      </Button>
    </div>
  );
}
