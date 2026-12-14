import { Separator } from '@/components/ui/separator';

export function SectionDivider() {
  return (
    <div className="w-80 rounded-lg border p-4">
      <div>
        <h3 className="text-sm font-semibold">Wallet overview</h3>
        <p className="text-muted-foreground text-xs">
          GTBank · ****4821 · Updated 3 minutes ago
        </p>
      </div>
      <Separator className="mt-4 mb-4" />
      <div>
        <h3 className="text-sm font-semibold">Recent activity</h3>
        <p className="text-muted-foreground text-xs">
          12 transactions this month
        </p>
      </div>
    </div>
  );
}

export function StatsRow() {
  return (
    <div className="flex h-16 w-80 items-center justify-center gap-6 rounded-lg border px-6">
      <div className="text-center">
        <p className="text-muted-foreground text-xs">Income</p>
        <p className="text-success text-sm font-semibold">₦850,000</p>
      </div>
      <Separator orientation="vertical" />
      <div className="text-center">
        <p className="text-muted-foreground text-xs">Expenses</p>
        <p className="text-sm font-semibold">₦412,300</p>
      </div>
      <Separator orientation="vertical" />
      <div className="text-center">
        <p className="text-muted-foreground text-xs">Net</p>
        <p className="text-sm font-semibold">₦437,700</p>
      </div>
    </div>
  );
}
