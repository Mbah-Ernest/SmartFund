export type Period = 'today' | 'week' | 'month' | 'all';

export const PERIOD_OPTIONS: { value: Period; label: string }[] = [
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'This week' },
  { value: 'month', label: 'This month' },
  { value: 'all', label: 'All time' },
];

/** yyyy-mm-dd in the user's own time zone. */
function dayKey(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Transaction dates are calendar days, so compare their date part only. Weeks start on Monday. */
export function inPeriod(date: string, period: Period): boolean {
  if (period === 'all') return true;
  const day = date.slice(0, 10);
  const now = new Date();
  const today = dayKey(now);
  if (period === 'today') return day === today;
  if (period === 'month') return day.slice(0, 7) === today.slice(0, 7);
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
  const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6);
  return day >= dayKey(monday) && day <= dayKey(sunday);
}
