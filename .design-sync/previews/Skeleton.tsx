import { Skeleton } from 'smartfund-web';

export const InvestorRow = () => (
  <div className="flex w-80 items-center gap-3">
    <Skeleton className="size-10 shrink-0 rounded-full" />
    <div className="flex flex-1 flex-col gap-2">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="h-3 w-24" />
    </div>
    <Skeleton className="h-4 w-16" />
  </div>
);

export const StatCardLoading = () => (
  <div className="w-80 rounded-xl border p-4">
    <div className="flex flex-col gap-3">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-8 w-44" />
      <Skeleton className="h-3 w-52" />
    </div>
  </div>
);

export const LedgerListLoading = () => (
  <div className="flex w-80 flex-col gap-3">
    {[0, 1, 2].map((row) => (
      <div key={row} className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-3 w-20" />
        </div>
        <Skeleton className="h-4 w-20" />
      </div>
    ))}
  </div>
);
