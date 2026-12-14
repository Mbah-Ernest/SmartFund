import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from 'smartfund-web';

export const VoidTransactionConfirm = () => (
  <AlertDialog open>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Void this transaction?</AlertDialogTitle>
        <AlertDialogDescription>
          SF-20260630-000117 · Management fee of ₦185,000.00 will be reversed
          with a balancing ledger entry. The original posting stays in the
          audit trail — this action cannot be undone.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Keep transaction</AlertDialogCancel>
        <AlertDialogAction className="bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20">
          Void transaction
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);
