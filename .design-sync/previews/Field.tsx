import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Input,
  Switch,
  Textarea,
} from 'smartfund-web';

export const TrancheForm = () => (
  <FieldGroup className="w-80 gap-4">
    <Field>
      <FieldLabel htmlFor="fld-investor">Investor name</FieldLabel>
      <Input id="fld-investor" defaultValue="Adaeze Okonkwo" />
      <FieldDescription>As it appears on the signed agreement.</FieldDescription>
    </Field>
    <Field>
      <FieldLabel htmlFor="fld-amount">Tranche amount (₦)</FieldLabel>
      <Input id="fld-amount" inputMode="decimal" placeholder="2,500,000.00" />
      <FieldDescription>Minimum tranche is ₦500,000.</FieldDescription>
    </Field>
  </FieldGroup>
);

export const ErrorState = () => (
  <Field data-invalid className="w-80">
    <FieldLabel htmlFor="fld-opening">Opening balance (₦)</FieldLabel>
    <Input id="fld-opening" aria-invalid defaultValue="-150,000" />
    <FieldError
      errors={[{ message: 'Opening balance cannot be negative.' }]}
    />
  </Field>
);

export const FieldSetSection = () => (
  <FieldSet className="w-80 gap-4">
    <FieldLegend>Deal notifications</FieldLegend>
    <FieldDescription>
      Choose how the fund operator is alerted on ledger activity.
    </FieldDescription>
    <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor="fld-maturity">Maturity reminders</FieldLabel>
        <FieldDescription>
          Email 14 days before a tranche matures.
        </FieldDescription>
      </FieldContent>
      <Switch id="fld-maturity" defaultChecked />
    </Field>
    <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor="fld-drift">Wallet drift alerts</FieldLabel>
        <FieldDescription>
          Flag reconciliation drift above ₦10,000.
        </FieldDescription>
      </FieldContent>
      <Switch id="fld-drift" />
    </Field>
  </FieldSet>
);

export const NotesField = () => (
  <Field className="w-80">
    <FieldLabel htmlFor="fld-notes">Payment notes</FieldLabel>
    <Textarea
      id="fld-notes"
      defaultValue="Second tranche received via GTBank transfer, ref TRF-88214."
    />
    <FieldDescription>Visible in the deal audit trail.</FieldDescription>
  </Field>
);
