import { useEffect } from 'react';
import { toast } from 'sonner';

import { Toaster } from '@/components/ui/sonner';

// Sonner's toast list is `position: fixed`, anchored to the bottom-right of
// its containing block. Each story wraps the trigger in a sized relative
// box so that containing block has real height for the toast to anchor
// against (a bare `<Toaster />` has no in-flow content to size against).
export function Success() {
  useEffect(() => {
    toast.success('Transaction posted — ₦45,000.00');
  }, []);
  return (
    <div className="bg-muted/30 relative h-[280px] w-[360px] rounded-lg border p-4">
      <p className="text-muted-foreground text-sm">Wallet · GTBank ****4821</p>
      <Toaster />
    </div>
  );
}

export function ErrorToast() {
  useEffect(() => {
    toast.error('Disbursement failed. Try again.');
  }, []);
  return (
    <div className="bg-muted/30 relative h-[280px] w-[360px] rounded-lg border p-4">
      <p className="text-muted-foreground text-sm">Tranche SF-20260630-000142</p>
      <Toaster />
    </div>
  );
}

export function Info() {
  useEffect(() => {
    toast('Wallet sync complete for GTBank · ****4821');
  }, []);
  return (
    <div className="bg-muted/30 relative h-[280px] w-[360px] rounded-lg border p-4">
      <p className="text-muted-foreground text-sm">Connected accounts</p>
      <Toaster />
    </div>
  );
}
