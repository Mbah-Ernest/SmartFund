import { Tabs, TabsList, TabsTrigger, TabsContent } from 'smartfund-web';

export const DealPageTabs = () => (
  <Tabs defaultValue="overview" className="w-full max-w-sm">
    <TabsList>
      <TabsTrigger value="overview">Overview</TabsTrigger>
      <TabsTrigger value="ledger">Ledger</TabsTrigger>
      <TabsTrigger value="documents">Documents</TabsTrigger>
    </TabsList>
    <TabsContent value="overview" className="text-muted-foreground text-sm">
      Lekki Gardens Phase 2 — ₦250,000,000.00 committed across 12 active
      tranches. Matures 30 Jun 2027.
    </TabsContent>
    <TabsContent value="ledger" className="text-muted-foreground text-sm">
      117 posted ledger transactions. All entries balanced.
    </TabsContent>
    <TabsContent value="documents" className="text-muted-foreground text-sm">
      6 documents on file, last updated 28 Jun 2026.
    </TabsContent>
  </Tabs>
);

export const WalletPeriodTabs = () => (
  <Tabs defaultValue="month" className="w-full max-w-sm">
    <TabsList className="w-full">
      <TabsTrigger value="month">This Month</TabsTrigger>
      <TabsTrigger value="last">Last Month</TabsTrigger>
      <TabsTrigger value="all">All Time</TabsTrigger>
    </TabsList>
    <TabsContent value="month" className="text-sm">
      <p>
        Spend <span className="font-semibold">₦342,750.00</span> across 48
        transactions
      </p>
      <p className="text-muted-foreground">
        Top category: Food &amp; Dining (₦96,400.00)
      </p>
    </TabsContent>
    <TabsContent value="last" className="text-sm">
      <p>
        Spend <span className="font-semibold">₦401,120.00</span> across 55
        transactions
      </p>
    </TabsContent>
    <TabsContent value="all" className="text-sm">
      <p>
        Spend <span className="font-semibold">₦4,812,900.00</span> since
        January 2026
      </p>
    </TabsContent>
  </Tabs>
);
