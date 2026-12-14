import { Collapsible, CollapsibleTrigger, CollapsibleContent } from 'smartfund-web';

const Chevron = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-muted-foreground size-4 shrink-0"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const DealDetails = () => (
  <Collapsible defaultOpen className="w-full max-w-sm rounded-lg border">
    <CollapsibleTrigger className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium">
      Lekki Gardens Phase 2 — deal details
      <Chevron />
    </CollapsibleTrigger>
    <CollapsibleContent className="border-t px-4 py-3">
      <dl className="space-y-1.5 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Committed capital</dt>
          <dd className="font-medium">₦250,000,000.00</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Active tranches</dt>
          <dd className="font-medium">12</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Maturity</dt>
          <dd className="font-medium">30 Jun 2027</dd>
        </div>
      </dl>
    </CollapsibleContent>
  </Collapsible>
);

export const TrancheAllocations = () => (
  <Collapsible defaultOpen className="w-full max-w-sm">
    <CollapsibleTrigger className="text-muted-foreground flex w-full items-center justify-between py-1 text-xs font-medium tracking-wide uppercase">
      Tranche allocations (3)
      <Chevron />
    </CollapsibleTrigger>
    <CollapsibleContent>
      <ul className="divide-y text-sm">
        <li className="flex items-center justify-between py-2">
          <span>Adaeze Okafor</span>
          <span className="font-medium">₦45,000,000.00</span>
        </li>
        <li className="flex items-center justify-between py-2">
          <span>Tunde Bakare</span>
          <span className="font-medium">₦30,000,000.00</span>
        </li>
        <li className="flex items-center justify-between py-2">
          <span>Ngozi Eze</span>
          <span className="font-medium">₦18,500,000.00</span>
        </li>
      </ul>
    </CollapsibleContent>
  </Collapsible>
);
