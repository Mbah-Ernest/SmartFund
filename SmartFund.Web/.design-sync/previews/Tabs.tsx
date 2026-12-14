import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';

export function WalletTabs() {
  return (
    <Tabs defaultValue="overview" className="w-[380px]">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="transactions">Transactions</TabsTrigger>
        <TabsTrigger value="goals">Goals</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="rounded-lg border p-4">
        <p className="text-muted-foreground text-xs">Current balance</p>
        <p className="text-2xl font-bold tracking-tight">₦482,650.00</p>
        <Separator className="mt-3 mb-3" />
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Opening balance</span>
          <span className="font-medium">₦300,000.00</span>
        </div>
        <div className="mt-1 flex justify-between text-sm">
          <span className="text-muted-foreground">Net change</span>
          <span className="text-success font-medium">+₦182,650.00</span>
        </div>
      </TabsContent>
      <TabsContent value="transactions" className="rounded-lg border p-4">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Jumia Nigeria</span>
            <span className="font-medium">-₦24,500.00</span>
          </div>
          <div className="flex justify-between">
            <span>Salary · Flutterwave Inc</span>
            <span className="text-success font-medium">+₦850,000.00</span>
          </div>
          <div className="flex justify-between">
            <span>Ikeja Electric</span>
            <span className="font-medium">-₦18,200.00</span>
          </div>
        </div>
      </TabsContent>
      <TabsContent value="goals" className="rounded-lg border p-4">
        <div className="space-y-3 text-sm">
          <div>
            <div className="flex justify-between">
              <span className="font-medium">Emergency Fund</span>
              <Badge variant="outline">80%</Badge>
            </div>
            <p className="text-muted-foreground text-xs">
              ₦480,000 of ₦600,000
            </p>
          </div>
          <div>
            <div className="flex justify-between">
              <span className="font-medium">Japa Relocation</span>
              <Badge variant="outline">24%</Badge>
            </div>
            <p className="text-muted-foreground text-xs">
              ₦1,200,000 of ₦5,000,000
            </p>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}

export function DealTabs() {
  return (
    <Tabs defaultValue="tranches" className="w-[380px]">
      <TabsList>
        <TabsTrigger value="tranches">Tranches</TabsTrigger>
        <TabsTrigger value="investors">Investors</TabsTrigger>
      </TabsList>
      <TabsContent value="tranches" className="rounded-lg border p-4">
        <p className="text-sm font-semibold">Lagos Real Estate Fund III</p>
        <div className="mt-2 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">SF-20260601-000118</span>
            <span className="font-medium">₦5,000,000.00</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">SF-20260612-000142</span>
            <span className="font-medium">₦1,500,000.00</span>
          </div>
        </div>
      </TabsContent>
      <TabsContent value="investors" className="rounded-lg border p-4">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Chiamaka Eze</span>
            <span className="font-medium">₦5,000,000.00</span>
          </div>
          <div className="flex justify-between">
            <span>Tunde Bakare</span>
            <span className="font-medium">₦1,500,000.00</span>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}
