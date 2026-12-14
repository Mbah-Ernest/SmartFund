import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export function Checked() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="ds-checkbox-checked" defaultChecked />
      <Label htmlFor="ds-checkbox-checked">Remember this device</Label>
    </div>
  );
}

export function Unchecked() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="ds-checkbox-unchecked" />
      <Label htmlFor="ds-checkbox-unchecked">Case sensitive</Label>
    </div>
  );
}

export function Disabled() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="ds-checkbox-disabled-checked" defaultChecked disabled />
        <Label htmlFor="ds-checkbox-disabled-checked">Auto-post matched credits</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="ds-checkbox-disabled-unchecked" disabled />
        <Label htmlFor="ds-checkbox-disabled-unchecked">Include archived wallets</Label>
      </div>
    </div>
  );
}

export function RuleOptions() {
  return (
    <div className="flex flex-wrap gap-4 rounded-xl border p-4">
      <label className="flex cursor-pointer items-center gap-2">
        <Checkbox id="ds-checkbox-regex" defaultChecked />
        <span className="text-sm font-medium">Regular expression</span>
      </label>
      <label className="flex cursor-pointer items-center gap-2">
        <Checkbox id="ds-checkbox-case" />
        <span className="text-sm font-medium">Case sensitive</span>
      </label>
    </div>
  );
}
