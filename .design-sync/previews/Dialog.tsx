import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Button,
  Input,
  Label,
} from 'smartfund-web';

export const RecordPaymentDialog = () => (
  <Dialog open>
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Record Payment</DialogTitle>
        <DialogDescription>
          Post an investor payment against tranche SF-20260615-000042 · Lekki
          Duplex Deal.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="payment-amount">Amount (₦)</Label>
          <Input
            id="payment-amount"
            inputMode="decimal"
            defaultValue="2,500,000.00"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="value-date">Value date</Label>
            <Input id="value-date" type="date" defaultValue="2026-07-01" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="payment-ref">Reference</Label>
            <Input id="payment-ref" defaultValue="GTB/TRF/48812" />
          </div>
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline">Cancel</Button>
        <Button>Post Payment</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);
