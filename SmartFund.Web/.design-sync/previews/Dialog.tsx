import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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

export function EditTransaction() {
  return (
    <>
      {/* static capture: neutralize enter animations so headless screenshots
          can't race the opacity-0 animate-in frame */}
      <style>{`[data-slot] { animation-duration: 0s !important; animation-delay: 0s !important; transition: none !important; }`}</style>
      <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit transaction</DialogTitle>
          <DialogDescription>
            Update the category and description for this transaction. Amount
            and date are locked once posted.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <Field>
            <FieldLabel htmlFor="ds-edit-amount">Amount</FieldLabel>
            <Input id="ds-edit-amount" value="₦24,500.00" disabled />
          </Field>
          <Field>
            <FieldLabel htmlFor="ds-edit-category">Category</FieldLabel>
            <Select defaultValue="transport">
              <SelectTrigger id="ds-edit-category" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="transport">Transport</SelectItem>
                <SelectItem value="food">Food &amp; Groceries</SelectItem>
                <SelectItem value="utilities">Utilities</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="ds-edit-desc">Description</FieldLabel>
            <Input id="ds-edit-desc" defaultValue="Uber ride — Lekki to Ikeja" />
          </Field>
        </div>
        <DialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button>Save changes</Button>
        </DialogFooter>
      </DialogContent>
      </Dialog>
    </>
  );
}
