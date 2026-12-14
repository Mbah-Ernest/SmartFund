import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const transactions = [
  { date: 'Jun 28', desc: 'Salary — Flutterwave Inc.', category: 'Income', amount: '+₦650,000.00', status: 'Posted' },
  { date: 'Jun 27', desc: 'Jumia order #88213', category: 'Shopping', amount: '-₦42,300.00', status: 'Posted' },
  { date: 'Jun 26', desc: 'Transfer to Savings Goal', category: 'Transfer', amount: '-₦100,000.00', status: 'Posted' },
  { date: 'Jun 25', desc: 'DSTV subscription', category: 'Bills', amount: '-₦24,500.00', status: 'Pending' },
];

export function Default() {
  return (
    <Table>
      <TableCaption>Recent transactions for Main Wallet.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-24">Date</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((t) => (
          <TableRow key={t.desc}>
            <TableCell className="text-muted-foreground">{t.date}</TableCell>
            <TableCell className="font-medium">{t.desc}</TableCell>
            <TableCell>{t.category}</TableCell>
            <TableCell>
              <Badge variant={t.status === 'Posted' ? 'secondary' : 'outline'}>
                {t.status}
              </Badge>
            </TableCell>
            <TableCell
              className={
                'text-right font-medium ' +
                (t.amount.startsWith('+') ? 'text-success' : '')
              }
            >
              {t.amount}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
