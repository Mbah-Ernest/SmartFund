import { Badge } from 'smartfund-web';

export const StatusVariants = () => (
  <div className="flex flex-wrap items-center gap-2">
    <Badge>Active</Badge>
    <Badge variant="secondary">Pending</Badge>
    <Badge variant="destructive">Void</Badge>
    <Badge variant="outline">Matured</Badge>
  </div>
);

export const TrancheStatusList = () => (
  <div className="w-full max-w-sm space-y-2 text-sm">
    <div className="flex items-center justify-between gap-2">
      <span className="truncate">SF-20260601-000038 · Adaeze Okafor</span>
      <Badge>Active</Badge>
    </div>
    <div className="flex items-center justify-between gap-2">
      <span className="truncate">SF-20260612-000054 · Tunde Bakare</span>
      <Badge variant="secondary">Pending</Badge>
    </div>
    <div className="flex items-center justify-between gap-2">
      <span className="truncate">SF-20260418-000009 · Ngozi Eze</span>
      <Badge variant="outline">Matured</Badge>
    </div>
    <div className="flex items-center justify-between gap-2">
      <span className="truncate">SF-20260530-000027 · Adaeze Okafor</span>
      <Badge variant="destructive">Void</Badge>
    </div>
  </div>
);

export const CountBadges = () => (
  <div className="flex flex-wrap items-center gap-3 text-sm">
    <span className="flex items-center gap-1.5">
      Deals <Badge variant="secondary">8</Badge>
    </span>
    <span className="flex items-center gap-1.5">
      Open tranches <Badge>24</Badge>
    </span>
    <span className="flex items-center gap-1.5">
      Unreviewed audit events <Badge variant="destructive">3</Badge>
    </span>
  </div>
);
