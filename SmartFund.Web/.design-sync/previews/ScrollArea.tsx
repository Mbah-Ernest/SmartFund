import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

const transactions = [
  { name: 'Jumia Nigeria', date: '18 Jun', amount: '-₦24,500.00' },
  { name: 'Salary · Flutterwave Inc', date: '17 Jun', amount: '+₦850,000.00' },
  { name: 'Ikeja Electric', date: '16 Jun', amount: '-₦18,200.00' },
  { name: 'Transfer to Tunde Bakare', date: '15 Jun', amount: '-₦50,000.00' },
  { name: 'Netflix', date: '14 Jun', amount: '-₦4,400.00' },
  { name: 'Spar Supermarket', date: '13 Jun', amount: '-₦32,750.00' },
  { name: 'Uber Trip', date: '12 Jun', amount: '-₦3,800.00' },
  { name: 'GTBank Interest', date: '11 Jun', amount: '+₦1,250.00' },
  { name: 'Chicken Republic', date: '10 Jun', amount: '-₦6,500.00' },
  { name: 'Transfer from Ngozi Okafor', date: '09 Jun', amount: '+₦100,000.00' },
  { name: 'MTN Airtime', date: '08 Jun', amount: '-₦5,000.00' },
  { name: 'Konga', date: '07 Jun', amount: '-₦15,300.00' },
  { name: 'DSTV Subscription', date: '05 Jun', amount: '-₦21,000.00' },
  { name: 'Rent Contribution', date: '03 Jun', amount: '-₦300,000.00' },
];

export function TransactionList() {
  return (
    <ScrollArea className="h-72 w-80 rounded-lg border">
      <div className="p-3">
        {transactions.map((tx, i) => (
          <div key={tx.name + i}>
            <div className="flex items-center justify-between py-2 text-sm">
              <div>
                <p className="font-medium">{tx.name}</p>
                <p className="text-muted-foreground text-xs">{tx.date}</p>
              </div>
              <span
                className={
                  tx.amount.startsWith('+')
                    ? 'text-success font-medium'
                    : 'font-medium'
                }
              >
                {tx.amount}
              </span>
            </div>
            {i < transactions.length - 1 && <Separator />}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

export function GoalsList() {
  const goals = [
    { name: 'Emergency Fund', progress: '₦480,000 / ₦600,000' },
    { name: 'New Laptop', progress: '₦210,000 / ₦750,000' },
    { name: 'Japa Relocation', progress: '₦1,200,000 / ₦5,000,000' },
    { name: 'Wedding Fund', progress: '₦600,000 / ₦2,500,000' },
    { name: 'Car Down Payment', progress: '₦350,000 / ₦1,800,000' },
    { name: 'Home Renovation', progress: '₦90,000 / ₦1,000,000' },
    { name: 'School Fees · Adaeze', progress: '₦150,000 / ₦400,000' },
    { name: 'Christmas Savings', progress: '₦40,000 / ₦200,000' },
  ];

  return (
    <ScrollArea className="h-72 w-72 rounded-lg border">
      <div className="space-y-3 p-3">
        {goals.map((goal) => (
          <div key={goal.name} className="text-sm">
            <p className="font-medium">{goal.name}</p>
            <p className="text-muted-foreground text-xs">{goal.progress}</p>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
