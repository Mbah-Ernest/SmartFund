import { CalendarRange } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field, FieldLabel } from '@/components/ui/field';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

export function FilterByDateRange() {
  return (
    <Popover defaultOpen>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          <CalendarRange />
          Filter by date
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72" align="start">
        <div className="grid gap-3">
          <p className="text-sm font-medium">Filter by date range</p>
          <div className="grid grid-cols-2 gap-2">
            <Field>
              <FieldLabel htmlFor="ds-filter-from" className="text-xs">
                From
              </FieldLabel>
              <Input id="ds-filter-from" type="date" defaultValue="2026-06-01" />
            </Field>
            <Field>
              <FieldLabel htmlFor="ds-filter-to" className="text-xs">
                To
              </FieldLabel>
              <Input id="ds-filter-to" type="date" defaultValue="2026-06-30" />
            </Field>
          </div>
          <Button size="sm" className="w-full">
            Apply filter
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
