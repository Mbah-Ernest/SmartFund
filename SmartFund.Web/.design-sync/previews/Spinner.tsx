import { Spinner } from '@/components/ui/spinner';

export function Inline() {
  return (
    <div className="text-muted-foreground flex items-center gap-2 text-sm">
      <Spinner />
      <span>Loading transactions…</span>
    </div>
  );
}

export function Standalone() {
  return (
    <div className="flex flex-col items-center gap-2 p-6">
      <Spinner className="size-8" />
      <p className="text-muted-foreground text-sm">Syncing wallet…</p>
    </div>
  );
}
