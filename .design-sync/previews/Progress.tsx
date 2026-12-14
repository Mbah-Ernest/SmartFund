import { Progress } from 'smartfund-web';

export const BudgetUtilization = () => (
  <div className="flex w-80 flex-col gap-4">
    <div className="grid gap-1.5">
      <div className="flex justify-between text-sm">
        <span className="font-medium">Food & Groceries</span>
        <span className="text-muted-foreground tabular-nums">
          ₦52,500 / ₦150,000
        </span>
      </div>
      <Progress value={35} />
    </div>
    <div className="grid gap-1.5">
      <div className="flex justify-between text-sm">
        <span className="font-medium">Transport</span>
        <span className="text-muted-foreground tabular-nums">
          ₦36,000 / ₦50,000
        </span>
      </div>
      <Progress value={72} />
    </div>
    <div className="grid gap-1.5">
      <div className="flex justify-between text-sm">
        <span className="font-medium">Rent</span>
        <span className="text-muted-foreground tabular-nums">
          ₦1,200,000 / ₦1,200,000
        </span>
      </div>
      <Progress value={100} />
    </div>
  </div>
);

export const DealFunding = () => (
  <div className="flex w-80 flex-col gap-2">
    <div className="flex justify-between text-sm">
      <span className="font-medium">Lekki Duplex Deal — funding</span>
      <span className="text-muted-foreground tabular-nums">58%</span>
    </div>
    <Progress value={58} />
    <p className="text-muted-foreground text-sm">
      ₦6,960,000 of ₦12,000,000 raised across 4 tranches
    </p>
  </div>
);

export const SavingsGoal = () => (
  <div className="flex w-80 flex-col gap-2">
    <div className="flex justify-between text-sm">
      <span className="font-medium">Emergency fund goal</span>
      <span className="text-muted-foreground tabular-nums">12%</span>
    </div>
    <Progress value={12} />
    <p className="text-muted-foreground text-sm">₦120,000 of ₦1,000,000 saved</p>
  </div>
);
