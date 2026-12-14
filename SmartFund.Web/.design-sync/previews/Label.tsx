import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';

export function LabeledField() {
  return (
    <div className="flex w-72 flex-col gap-1.5">
      <Label htmlFor="ds-label-name">Savings goal name</Label>
      <Input id="ds-label-name" defaultValue="New car down payment" />
    </div>
  );
}

export function RequiredField() {
  return (
    <div className="flex w-72 flex-col gap-1.5">
      <Label htmlFor="ds-label-amount">
        Loan disbursement amount (₦) <span className="text-destructive">*</span>
      </Label>
      <Input id="ds-label-amount" type="number" placeholder="0.00" />
    </div>
  );
}

export function WithCheckbox() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="ds-label-checkbox" defaultChecked />
      <Label htmlFor="ds-label-checkbox">Remember this device</Label>
    </div>
  );
}

export function DisabledField() {
  return (
    <div className="group flex w-72 flex-col gap-1.5" data-disabled="true">
      <Label htmlFor="ds-label-disabled">Wallet currency</Label>
      <Input id="ds-label-disabled" disabled defaultValue="NGN" />
    </div>
  );
}
