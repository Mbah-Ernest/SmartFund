import { Skeleton } from '@/components/ui/skeleton';

export function TransactionRow() {
  return (
    <div className="flex w-[320px] items-center gap-3">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="w-[280px] space-y-3 rounded-lg border p-4">
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-7 w-3/4" />
      <Skeleton className="h-3 w-1/3" />
    </div>
  );
}

export function ListSkeleton() {
  return (
    <div className="w-[320px] space-y-3">
      <div className="flex items-center gap-3">
        <Skeleton className="size-8 rounded-full" />
        <Skeleton className="h-3 flex-1" />
      </div>
      <div className="flex items-center gap-3">
        <Skeleton className="size-8 rounded-full" />
        <Skeleton className="h-3 flex-1" />
      </div>
      <div className="flex items-center gap-3">
        <Skeleton className="size-8 rounded-full" />
        <Skeleton className="h-3 flex-1" />
      </div>
    </div>
  );
}
