import { Label, Switch } from 'smartfund-web';

export const States = () => (
  <div className="flex items-center gap-6">
    <div className="flex items-center gap-2">
      <Switch id="sw-off" />
      <Label htmlFor="sw-off">Off</Label>
    </div>
    <div className="flex items-center gap-2">
      <Switch id="sw-on" defaultChecked />
      <Label htmlFor="sw-on">On</Label>
    </div>
    <div className="flex items-center gap-2">
      <Switch id="sw-disabled" disabled />
      <Label htmlFor="sw-disabled">Disabled</Label>
    </div>
  </div>
);

export const NotificationSettings = () => (
  <div className="flex w-80 flex-col gap-4">
    <div className="flex items-center justify-between gap-3">
      <div className="grid gap-1">
        <Label htmlFor="sw-maturity">Tranche maturity alerts</Label>
        <p className="text-muted-foreground text-sm">
          Email 14 days before maturity
        </p>
      </div>
      <Switch id="sw-maturity" defaultChecked />
    </div>
    <div className="flex items-center justify-between gap-3">
      <div className="grid gap-1">
        <Label htmlFor="sw-budget">Budget overspend warnings</Label>
        <p className="text-muted-foreground text-sm">
          Warn when a budget passes 90%
        </p>
      </div>
      <Switch id="sw-budget" defaultChecked />
    </div>
    <div className="flex items-center justify-between gap-3">
      <div className="grid gap-1">
        <Label htmlFor="sw-sync">Mono bank sync</Label>
        <p className="text-muted-foreground text-sm">
          Paused — manual entry active
        </p>
      </div>
      <Switch id="sw-sync" />
    </div>
  </div>
);
