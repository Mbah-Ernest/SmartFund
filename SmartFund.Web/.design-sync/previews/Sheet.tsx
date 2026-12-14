import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field, FieldLabel } from '@/components/ui/field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function AddTransaction() {
  return (
    <Sheet defaultOpen>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Add transaction</SheetTitle>
          <SheetDescription>
            Record income, expense or transfer against a wallet.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 px-4">
          <Field>
            <FieldLabel htmlFor="ds-add-wallet">Wallet</FieldLabel>
            <Select defaultValue="gtbank">
              <SelectTrigger id="ds-add-wallet" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gtbank">GTBank · ****4821</SelectItem>
                <SelectItem value="cash">Cash wallet</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="ds-add-amount">Amount</FieldLabel>
            <Input id="ds-add-amount" placeholder="₦0.00" defaultValue="15,000.00" />
          </Field>
          <Field>
            <FieldLabel htmlFor="ds-add-desc">Description</FieldLabel>
            <Input id="ds-add-desc" placeholder="e.g. Jumia order" />
          </Field>
        </div>
        <SheetFooter>
          <Button>Save transaction</Button>
          <Button variant="outline">Cancel</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
