import { Separator } from 'smartfund-web';

export const SectionDivider = () => (
  <div className="w-full max-w-sm">
    <div>
      <h4 className="text-sm font-medium">Lekki Gardens Phase 2</h4>
      <p className="text-muted-foreground text-sm">
        Real-estate bridge financing · 12 tranches
      </p>
    </div>
    <Separator className="my-3" />
    <div className="text-sm">
      <p>
        Committed capital{' '}
        <span className="font-medium">₦250,000,000.00</span>
      </p>
      <p className="text-muted-foreground">Matures 30 Jun 2027</p>
    </div>
  </div>
);

export const ToolbarDividers = () => (
  <div className="flex h-6 items-center gap-3 text-sm">
    <span>Deals</span>
    <Separator orientation="vertical" />
    <span>Tranches</span>
    <Separator orientation="vertical" />
    <span>Wallets</span>
    <Separator orientation="vertical" />
    <span>Audit Log</span>
  </div>
);

export const StatRow = () => (
  <div className="flex h-10 items-center gap-4">
    <div className="flex flex-col leading-tight">
      <span className="text-muted-foreground text-xs">AUM</span>
      <span className="text-sm font-semibold tabular-nums">₦1.2bn</span>
    </div>
    <Separator orientation="vertical" />
    <div className="flex flex-col leading-tight">
      <span className="text-muted-foreground text-xs">Active deals</span>
      <span className="text-sm font-semibold tabular-nums">8</span>
    </div>
    <Separator orientation="vertical" />
    <div className="flex flex-col leading-tight">
      <span className="text-muted-foreground text-xs">Investors</span>
      <span className="text-sm font-semibold tabular-nums">34</span>
    </div>
  </div>
);
