import { CircleAlert, CircleCheck } from 'lucide-react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function Destructive() {
  return (
    <Alert variant="destructive" className="w-[380px]">
      <CircleAlert />
      <AlertTitle>Disbursement failed</AlertTitle>
      <AlertDescription>
        Insufficient float balance to disburse ₦1,500,000.00 to Tunde Bakare.
      </AlertDescription>
    </Alert>
  );
}

export function Default() {
  return (
    <Alert className="w-[380px]">
      <CircleCheck />
      <AlertTitle>Goal on track</AlertTitle>
      <AlertDescription>
        Your savings goal is on track — ₦340,000.00 saved toward the
        ₦500,000.00 school fees target.
      </AlertDescription>
    </Alert>
  );
}
