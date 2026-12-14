## SmartFund UI conventions

SmartFund is a Nigerian fintech product (investment fund management +
personal finance). Build with real ₦ (Naira) amounts, Nigerian names, and
finance vocabulary (wallets, tranches, disbursements, budgets, savings
goals) — never generic placeholder content.

### Styling idiom: Tailwind CSS utility classes + OKLCH design tokens

There are no CSS-in-JS props and no exported style-system components —
style every layout with **Tailwind utility classes** directly on elements
(`className="flex items-center gap-3 rounded-xl border p-4"`). Components
already carry their own internal styling; only add layout/spacing
utilities around them.

Reference these semantic color tokens (defined as OKLCH CSS variables,
consumed via Tailwind's `bg-*`/`text-*`/`border-*` utilities — never hard-code
hex/rgb):

| Utility class | Use |
|---|---|
| `bg-background` / `text-foreground` | page background / default text |
| `bg-card` / `text-card-foreground` | card surfaces |
| `bg-primary` / `text-primary-foreground` | primary actions (violet brand) |
| `bg-secondary`, `bg-muted`, `bg-accent` | secondary surfaces, muted text/bg, hover accents |
| `bg-destructive` | destructive actions/errors |
| `text-success`, `text-warning` | positive/warning signals (e.g. income amounts, cautions) — no `bg-success`/`bg-warning` utility pair beyond text; use `className="bg-success/15 text-success"` style translucent badges as needed |
| `border-border`, `bg-input`, `ring-ring` | borders, form inputs, focus rings |
| `bg-sidebar*` family | sidebar-specific surfaces (`bg-sidebar`, `text-sidebar-foreground`, `bg-sidebar-accent`, etc.) |

Radius: use `rounded-md`/`rounded-lg`/`rounded-xl` (mapped to the `--radius`
token scale) rather than arbitrary values. Dark mode is the primary
experience (default theme) — both light and dark values are already baked
into each token, so components never need `dark:` variants themselves.

### Where the truth lives

- `styles.css` (root) — the compiled stylesheet closure; every design
  consumes only what's reachable from its `@import` chain.
- Each component's own `<Name>.d.ts` — the prop contract to code against.
- `<Name>.prompt.md` — per-component usage notes.

### Composition notes

- Components are shadcn/Radix-style: primitives compose via named
  subparts from the same family (e.g. `Card` + `CardHeader` +
  `CardTitle` + `CardContent` + `CardFooter`; `Dialog` + `DialogContent` +
  `DialogHeader` + `DialogTitle` + `DialogFooter`). Always import the
  subparts you need alongside the root component — they are not optional
  wrapper sugar, they carry the actual layout/spacing.
- `Sidebar` needs a `SidebarProvider` ancestor (it also brings in
  `TooltipProvider` internally) — wrap any sidebar layout in
  `<SidebarProvider>`.
- `Tooltip` needs a `TooltipProvider` ancestor if used outside a
  `Sidebar`/`SidebarProvider` context.

### Example: a wallet balance card

```tsx
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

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
  </CardContent>
  <CardFooter className="gap-2 border-t [.border-t]:pt-6">
    <Button size="sm" variant="outline" className="flex-1">Reconcile</Button>
    <Button size="sm" className="flex-1">Add transaction</Button>
  </CardFooter>
</Card>
```
