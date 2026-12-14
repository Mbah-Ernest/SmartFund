import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  Badge,
} from 'smartfund-web';

export const TrancheTable = () => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Tranche</TableHead>
        <TableHead>Investor</TableHead>
        <TableHead>Status</TableHead>
        <TableHead className="text-right">Amount</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell className="font-medium">SF-20260610-000018</TableCell>
        <TableCell>Adaeze Okafor</TableCell>
        <TableCell>
          <Badge>Active</Badge>
        </TableCell>
        <TableCell className="text-right tabular-nums">₦5,000,000.00</TableCell>
      </TableRow>
      <TableRow>
        <TableCell className="font-medium">SF-20260612-000019</TableCell>
        <TableCell>Tunde Bakare</TableCell>
        <TableCell>
          <Badge variant="secondary">Pending</Badge>
        </TableCell>
        <TableCell className="text-right tabular-nums">₦2,750,000.00</TableCell>
      </TableRow>
      <TableRow>
        <TableCell className="font-medium">SF-20260601-000015</TableCell>
        <TableCell>Ngozi Eze</TableCell>
        <TableCell>
          <Badge variant="outline">Matured</Badge>
        </TableCell>
        <TableCell className="text-right tabular-nums">₦8,400,000.00</TableCell>
      </TableRow>
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableCell colSpan={3}>Total</TableCell>
        <TableCell className="text-right tabular-nums">₦16,150,000.00</TableCell>
      </TableRow>
    </TableFooter>
  </Table>
);
