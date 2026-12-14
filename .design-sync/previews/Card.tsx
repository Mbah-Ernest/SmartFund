import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
  Button,
  Badge,
} from 'smartfund-web';

export const StatCard = () => (
  <Card className="w-80">
    <CardHeader>
      <CardDescription>Total Wallet Balance</CardDescription>
      <CardTitle className="text-3xl font-bold tabular-nums">₦4,250,000.00</CardTitle>
      <CardAction>
        <Badge variant="secondary">+12.5%</Badge>
      </CardAction>
    </CardHeader>
    <CardContent>
      <p className="text-muted-foreground text-sm">Across 3 wallets, updated 2 minutes ago</p>
    </CardContent>
  </Card>
);

export const FullCard = () => (
  <Card className="w-96">
    <CardHeader>
      <CardTitle>Lekki Duplex Deal</CardTitle>
      <CardDescription>Real-estate tranche · SF-20260615-000042</CardDescription>
      <CardAction>
        <Badge>Active</Badge>
      </CardAction>
    </CardHeader>
    <CardContent className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Principal</span>
        <span className="font-medium tabular-nums">₦12,000,000</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Expected ROI</span>
        <span className="font-medium">18% p.a.</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Maturity</span>
        <span className="font-medium">15 Dec 2026</span>
      </div>
    </CardContent>
    <CardFooter className="gap-2">
      <Button size="sm">Record Payment</Button>
      <Button size="sm" variant="outline">
        View Ledger
      </Button>
    </CardFooter>
  </Card>
);
