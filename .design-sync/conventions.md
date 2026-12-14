# SmartFund UI — build conventions

SmartFund is a Nigerian investment-fund management platform (deals, tranches, double-entry ledger, personal-finance wallets). Currency is Naira: format amounts as `₦12,000,000.00` and add `tabular-nums` to numeric cells.

## Setup & wrapping

- No global provider is required. Two exceptions: wrap `Tooltip` usages in `TooltipProvider`, and any `Sidebar*` composition in `SidebarProvider` (put page content in `SidebarInset`; `useSidebar` is available).
- **Dark mode** is class-based: add `className="dark"` on the outermost wrapper and every token flips (the app defaults to dark). Without it you get the light theme.
- Fonts (Inter, Geist Mono) load through `styles.css` via remote `@import` — nothing to set up.
- Overlays (`Dialog`, `AlertDialog`, `Sheet`, `DropdownMenu`, `Popover`, `Select`) are Radix-based compounds: compose `<Dialog><DialogTrigger/><DialogContent>…` and control with `open`/`defaultOpen`.

## Styling idiom

Tailwind utility classes over **semantic design tokens** — never hard-code hex colors. The token vocabulary (each `X` gives `bg-X`, `text-X`, `border-X`, …):

| Family | Classes |
|---|---|
| Surfaces | `bg-background`, `bg-card text-card-foreground`, `bg-popover` |
| Brand | `bg-primary text-primary-foreground`, `bg-secondary text-secondary-foreground`, `bg-accent` |
| Muted text | `text-muted-foreground`, `bg-muted` |
| Status | `bg-destructive`, `text-destructive`, `bg-success text-success-foreground`, `bg-warning text-warning-foreground` |
| Chrome | `border-border`, `border-input`, `ring-ring` |
| Sidebar | `bg-sidebar`, `text-sidebar-foreground`, `bg-sidebar-primary`, `bg-sidebar-accent` |
| Charts | `--color-chart-1` … `--color-chart-5` (use as `var(--color-chart-N)` for chart fills/strokes) |

`.glass` / `.glass-hover` give frosted-glass cards (used on auth pages). `buttonVariants` / `badgeVariants` (cva) are exported for styling links as buttons: `<a className={buttonVariants({ variant: 'outline' })}>`.

Component-internal icons ship inside the components; for your own icons use inline SVGs sized with `size-4`.

## Where the truth lives

Read `styles.css` (and its imports — all tokens are defined there for `:root` and `.dark`) before styling. Each component's API contract is `components/<group>/<Name>/<Name>.d.ts`; usage examples are in `<Name>.prompt.md`. Compound children (e.g. `CardHeader`, `DialogContent`, `SidebarMenu`, `TableRow`, `FieldLabel`, `SelectItem`) have no separate folder but are all importable.

## Idiomatic page pattern

Every interior page: title block, then content in Cards:

```tsx
<div className="flex flex-1 flex-col gap-4 p-4 pt-0">
  <div>
    <h1 className="text-2xl font-bold tracking-tight">Deals</h1>
    <p className="text-muted-foreground text-sm">Active investment deals and tranches</p>
  </div>
  <Card>
    <CardHeader>
      <CardDescription>Total Wallet Balance</CardDescription>
      <CardTitle className="text-3xl font-bold tabular-nums">₦4,250,000.00</CardTitle>
      <CardAction><Badge variant="secondary">+12.5%</Badge></CardAction>
    </CardHeader>
    <CardContent>
      <p className="text-muted-foreground text-sm">Across 3 wallets</p>
    </CardContent>
  </Card>
</div>
```

Status chips: `<Badge>Active</Badge>`, `<Badge variant="secondary">Pending</Badge>`, `<Badge variant="outline">Matured</Badge>`, `<Badge variant="destructive">Void</Badge>`.
