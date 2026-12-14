import { ChevronsUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

export function TransactionDetails() {
  return (
    <Collapsible defaultOpen className="w-80 rounded-lg border p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium">Jumia Nigeria · ₦24,500.00</p>
          <p className="text-muted-foreground text-xs">
            Posted 18 Jun 2026
          </p>
        </div>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Toggle details">
            <ChevronsUpDown className="size-4" />
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="mt-3 space-y-2 border-t pt-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Category</span>
          <span className="font-medium">Shopping</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Wallet</span>
          <span className="font-medium">GTBank · ****4821</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Reference</span>
          <span className="font-medium">SF-20260618-000231</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Source</span>
          <span className="font-medium">Manual entry</span>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function GoalBreakdown() {
  return (
    <Collapsible defaultOpen className="w-80 rounded-lg border p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">Show savings goal breakdown</p>
        <CollapsibleTrigger asChild>
          <Button variant="outline" size="sm">
            <ChevronsUpDown className="size-4" />
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="mt-3 space-y-2 border-t pt-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Target</span>
          <span className="font-medium">₦2,000,000.00</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Saved so far</span>
          <span className="font-medium">₦740,000.00</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Monthly contribution</span>
          <span className="font-medium">₦150,000.00</span>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
