import { CircleHelp } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export function NetOfFees() {
  return (
    <TooltipProvider>
      <Tooltip defaultOpen>
        <TooltipTrigger asChild>
          <button
            type="button"
            className="text-muted-foreground inline-flex items-center gap-1.5 text-sm"
          >
            Net return
            <CircleHelp className="size-4" />
          </button>
        </TooltipTrigger>
        <TooltipContent>Net of platform fees</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
