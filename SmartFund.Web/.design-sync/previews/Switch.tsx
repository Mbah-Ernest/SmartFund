import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export function On() {
  return (
    <div className="flex items-center gap-2">
      <Switch id="ds-switch-on" defaultChecked />
      <Label htmlFor="ds-switch-on">Auto-post matched credits</Label>
    </div>
  );
}

export function Off() {
  return (
    <div className="flex items-center gap-2">
      <Switch id="ds-switch-off" />
      <Label htmlFor="ds-switch-off">Notify me on large withdrawals</Label>
    </div>
  );
}

export function Disabled() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Switch id="ds-switch-disabled-on" defaultChecked disabled />
        <Label htmlFor="ds-switch-disabled-on">Mono bank sync (paused)</Label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="ds-switch-disabled-off" disabled />
        <Label htmlFor="ds-switch-disabled-off">WhatsApp assistant (coming soon)</Label>
      </div>
    </div>
  );
}
