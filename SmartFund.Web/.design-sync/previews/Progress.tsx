import { Progress } from '@/components/ui/progress';

export function NotStarted() {
  return (
    <div className="w-[260px] space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium">Emergency fund</span>
        <span className="text-muted-foreground">0%</span>
      </div>
      <Progress value={0} />
    </div>
  );
}

export function InProgress() {
  return (
    <div className="w-[260px] space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium">School fees</span>
        <span className="text-muted-foreground">35%</span>
      </div>
      <Progress value={35} />
    </div>
  );
}

export function NearGoal() {
  return (
    <div className="w-[260px] space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium">Rent fund</span>
        <span className="text-muted-foreground">68%</span>
      </div>
      <Progress value={68} />
    </div>
  );
}

export function Complete() {
  return (
    <div className="w-[260px] space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium">New laptop</span>
        <span className="text-muted-foreground">100%</span>
      </div>
      <Progress value={100} />
    </div>
  );
}
