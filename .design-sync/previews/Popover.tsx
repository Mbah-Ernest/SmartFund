import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  Button,
  Input,
  Label,
} from 'smartfund-web';

export const LedgerFilterPopover = () => (
  <div className="flex h-[320px] items-start justify-center pt-6">
    <Popover open>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          Filter ledger
        </Button>
      </PopoverTrigger>
      <PopoverContent align="center" className="w-72">
        <div className="grid gap-3">
          <div className="space-y-1">
            <h4 className="leading-none font-medium">Date range</h4>
            <p className="text-muted-foreground text-sm">
              Show ledger entries posted within this range.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="grid gap-1.5">
              <Label htmlFor="filter-from" className="text-xs">
                From
              </Label>
              <Input
                id="filter-from"
                type="date"
                defaultValue="2026-06-01"
                className="h-8"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="filter-to" className="text-xs">
                To
              </Label>
              <Input
                id="filter-to"
                type="date"
                defaultValue="2026-06-30"
                className="h-8"
              />
            </div>
          </div>
          <Button size="sm">Apply filter</Button>
        </div>
      </PopoverContent>
    </Popover>
  </div>
);
