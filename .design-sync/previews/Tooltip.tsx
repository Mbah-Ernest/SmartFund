import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from 'smartfund-web';

export const BalanceInfoTooltip = () => (
  <TooltipProvider>
    <div className="flex h-[180px] items-end justify-center pb-10">
      <Tooltip open>
        <TooltipTrigger asChild>
          <span className="text-sm font-medium tabular-nums underline decoration-dotted underline-offset-4">
            ₦4,250,000.00
          </span>
        </TooltipTrigger>
        <TooltipContent sideOffset={6} className="max-w-72">
          Effective balance = ₦1,000,000 opening balance + posted ledger
          entries
        </TooltipContent>
      </Tooltip>
    </div>
  </TooltipProvider>
);
