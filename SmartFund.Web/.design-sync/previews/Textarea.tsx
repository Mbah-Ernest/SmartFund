import { Textarea } from '@/components/ui/textarea';

export function Default() {
  return (
    <div className="flex w-80 flex-col gap-1.5">
      <label className="text-sm leading-none font-medium" htmlFor="ds-textarea-default">
        Transaction description <span className="text-muted-foreground">(optional)</span>
      </label>
      <Textarea
        id="ds-textarea-default"
        rows={3}
        defaultValue="Monthly contribution to the Lagos rent savings goal."
      />
    </div>
  );
}

export function Placeholder() {
  return (
    <div className="flex w-80 flex-col gap-1.5">
      <label className="text-sm leading-none font-medium" htmlFor="ds-textarea-placeholder">
        Reconciliation note
      </label>
      <Textarea id="ds-textarea-placeholder" rows={3} placeholder="Explain the balance drift, e.g. unposted POS charge" />
    </div>
  );
}

export function Disabled() {
  return (
    <div className="flex w-80 flex-col gap-1.5">
      <label className="text-sm leading-none font-medium text-muted-foreground" htmlFor="ds-textarea-disabled">
        Audit comment
      </label>
      <Textarea
        id="ds-textarea-disabled"
        rows={3}
        disabled
        defaultValue="Locked once a tranche is posted."
      />
    </div>
  );
}
