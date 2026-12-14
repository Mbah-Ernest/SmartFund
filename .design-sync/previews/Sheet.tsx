import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  Button,
  Input,
  Label,
} from 'smartfund-web';

export const QuickEntryPanel = () => (
  <Sheet open>
    <SheetContent side="right">
      <SheetHeader>
        <SheetTitle>Quick entry — Expense</SheetTitle>
        <SheetDescription>
          Record a manual expense against your GTBank wallet. The sheet stays
          open for batch entry.
        </SheetDescription>
      </SheetHeader>
      <div className="grid gap-4 px-4">
        <div className="grid gap-2">
          <Label htmlFor="qe-amount">Amount (₦)</Label>
          <Input id="qe-amount" inputMode="decimal" defaultValue="18,500.00" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="qe-desc">Description</Label>
          <Input id="qe-desc" defaultValue="Lunch — Chicken Republic, Yaba" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="qe-date">Date</Label>
          <Input id="qe-date" type="date" defaultValue="2026-07-01" />
        </div>
      </div>
      <SheetFooter>
        <Button>Save &amp; add another</Button>
        <Button variant="outline">Done</Button>
      </SheetFooter>
    </SheetContent>
  </Sheet>
);
