import { ScrollArea } from 'smartfund-web';

const transactions = [
  { date: '30 Jun', desc: 'Salary — Zenith Payroll', amount: '+₦850,000.00' },
  { date: '29 Jun', desc: 'Shoprite Lekki', amount: '-₦42,300.00' },
  { date: '28 Jun', desc: 'Bolt ride — VI to Yaba', amount: '-₦6,750.00' },
  { date: '27 Jun', desc: 'Transfer to Savings Wallet', amount: '-₦200,000.00' },
  { date: '26 Jun', desc: 'DSTV Premium renewal', amount: '-₦37,000.00' },
  { date: '25 Jun', desc: 'Chicken Republic', amount: '-₦8,400.00' },
  { date: '24 Jun', desc: 'MTN airtime top-up', amount: '-₦5,000.00' },
  { date: '23 Jun', desc: 'Freelance invoice — Paystack', amount: '+₦150,000.00' },
  { date: '21 Jun', desc: 'Ikeja City Mall', amount: '-₦63,150.00' },
  { date: '20 Jun', desc: 'Fuel — Total Energies', amount: '-₦28,000.00' },
  { date: '18 Jun', desc: 'Rent contribution', amount: '-₦300,000.00' },
  { date: '16 Jun', desc: 'Opening balance adjustment', amount: '+₦42,500.00' },
];

export const WalletTransactions = () => (
  <ScrollArea className="h-48 w-64 rounded-md border">
    <div className="p-3">
      <p className="text-muted-foreground mb-2 text-xs font-medium tracking-wide uppercase">
        GTBank Wallet — June 2026
      </p>
      <ul className="divide-y">
        {transactions.map((t) => (
          <li
            key={t.date + t.desc}
            className="flex w-52 items-center gap-2 py-1.5"
          >
            <span className="text-muted-foreground w-10 shrink-0 text-[10px]">
              {t.date}
            </span>
            <span className="min-w-0 flex-1 truncate text-xs">{t.desc}</span>
            <span className="shrink-0 text-[10px] font-medium tabular-nums">
              {t.amount}
            </span>
          </li>
        ))}
      </ul>
    </div>
  </ScrollArea>
);

export const AuditTrail = () => (
  <ScrollArea className="h-48 w-64 rounded-md border">
    <div className="space-y-3 p-3 text-xs">
      <p className="text-muted-foreground font-medium tracking-wide uppercase">
        Audit trail — SF-20260630-000117
      </p>
      {[
        ['30 Jun 09:14', 'Tranche SF-20260630-000117 drafted by admin'],
        ['30 Jun 09:16', 'Investor set to Adaeze Okafor'],
        ['30 Jun 09:18', 'Principal set to ₦5,000,000.00'],
        ['30 Jun 09:21', 'Ledger transaction posted (2 entries)'],
        ['30 Jun 10:02', 'Deal allocation confirmed — Lekki Gardens Phase 2'],
        ['30 Jun 11:47', 'Certificate generated and filed'],
        ['30 Jun 12:03', 'Maturity date set to 30 Jun 2027'],
        ['30 Jun 14:25', 'Reviewed by operator — no exceptions'],
      ].map(([time, event]) => (
        <div key={time} className="space-y-0.5">
          <p className="text-muted-foreground tabular-nums">{time}</p>
          <p>{event}</p>
        </div>
      ))}
    </div>
  </ScrollArea>
);
