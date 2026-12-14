import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';

export function AddTransactionForm() {
  return (
    <FieldSet className="w-96">
      <FieldLegend>Add transaction</FieldLegend>
      <FieldDescription>Record a manual income, expense, or transfer entry.</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="ds-field-amount">Amount (₦)</FieldLabel>
          <Input id="ds-field-amount" type="number" min="0.01" step="0.01" placeholder="0.00" />
        </Field>
        <Field>
          <FieldLabel htmlFor="ds-field-desc">
            Description <span className="text-muted-foreground">(optional)</span>
          </FieldLabel>
          <Textarea id="ds-field-desc" rows={2} placeholder="e.g. Generator diesel, market run" />
          <FieldDescription>Shown on the ledger next to this entry.</FieldDescription>
        </Field>
        <FieldSeparator />
        <Field>
          <FieldLabel htmlFor="ds-field-payer">Recorded by</FieldLabel>
          <Input id="ds-field-payer" defaultValue="Chiamaka Eze" />
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}

export function UpdateBankDetails() {
  return (
    <FieldSet className="w-96">
      <FieldLegend>Update bank details</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="ds-field-bank">Bank name</FieldLabel>
          <Input id="ds-field-bank" defaultValue="Guaranty Trust Bank" />
        </Field>
        <Field>
          <FieldLabel htmlFor="ds-field-acct">Account number</FieldLabel>
          <Input id="ds-field-acct" defaultValue="0123456789" />
          <FieldDescription>Used to match incoming Mono bank sync transactions.</FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}

export function WithError() {
  return (
    <Field className="w-80" data-invalid="true">
      <FieldLabel htmlFor="ds-field-error-amount">Amount (₦)</FieldLabel>
      <Input id="ds-field-error-amount" type="number" defaultValue="-500" aria-invalid="true" />
      <FieldError>Amount must be greater than zero.</FieldError>
    </Field>
  );
}

export function HorizontalToggleRow() {
  return (
    <Field orientation="horizontal" className="w-96 rounded-xl border p-4">
      <FieldLabel htmlFor="ds-field-autopost">
        Auto-post matched credits
        <FieldDescription>Automatically post Mono bank sync credits that match a saved rule.</FieldDescription>
      </FieldLabel>
      <Switch id="ds-field-autopost" defaultChecked />
    </Field>
  );
}
