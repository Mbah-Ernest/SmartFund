import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function Default() {
  return (
    <Card className="w-[360px]">
      <CardHeader>
        <CardTitle>Wallet balance</CardTitle>
        <CardDescription>GTBank · ****4821</CardDescription>
        <CardAction>
          <Badge variant="outline">Synced</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-bold tracking-tight">₦482,650.00</p>
        <p className="text-muted-foreground mt-1 text-sm">
          Updated 3 minutes ago
        </p>
      </CardContent>
      <CardFooter className="gap-2 border-t [.border-t]:pt-6">
        <Button size="sm" variant="outline" className="flex-1">
          Reconcile
        </Button>
        <Button size="sm" className="flex-1">
          Add transaction
        </Button>
      </CardFooter>
    </Card>
  );
}

export function StatCard() {
  return (
    <Card className="w-[280px]">
      <CardHeader>
        <CardDescription>Total invested this quarter</CardDescription>
        <CardTitle className="text-2xl">₦12,400,000</CardTitle>
        <CardAction>
          <Badge className="bg-success/15 text-success border-transparent">
            +8.2%
          </Badge>
        </CardAction>
      </CardHeader>
    </Card>
  );
}

export function FormCard() {
  return (
    <Card className="w-[360px]">
      <CardHeader>
        <CardTitle>Approve disbursement</CardTitle>
        <CardDescription>
          Tranche SF-20260630-000142 · Chiamaka Eze
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Amount</span>
          <span className="font-medium">₦1,500,000.00</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Deal</span>
          <span className="font-medium">Lagos Real Estate Fund III</span>
        </div>
      </CardContent>
      <CardFooter className="gap-2 border-t [.border-t]:pt-6">
        <Button variant="outline" className="flex-1">
          Reject
        </Button>
        <Button className="flex-1">Approve</Button>
      </CardFooter>
    </Card>
  );
}
