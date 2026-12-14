import { Button } from '@/components/ui/button';
import { PERIOD_OPTIONS, type Period } from '../utils/periods';

export default function PeriodFilter({ value, onChange }: { value: Period; onChange: (period: Period) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {PERIOD_OPTIONS.map((o) => (
        <Button
          key={o.value}
          type="button"
          size="sm"
          variant={value === o.value ? 'default' : 'outline'}
          onClick={() => onChange(o.value)}
          className="h-9 rounded-full px-3.5 text-xs"
        >
          {o.label}
        </Button>
      ))}
    </div>
  );
}
