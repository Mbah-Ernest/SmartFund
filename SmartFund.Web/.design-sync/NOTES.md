# /design-sync notes — SmartFund UI

## Repo shape

- SmartFund.Web is an app (Vite + React), not a publishable npm package — no
  Storybook, no existing library build. The component kit synced here is
  `src/components/ui/` (the shadcn/Radix-style primitives documented in the
  root `CLAUDE.md`).
- A dedicated library build was added so the converter has a real `dist/`
  + `.d.ts` to read (stronger prop contracts than synth-entry mode):
  - `src/components/ui/index.ts` — barrel of named exports (durable, part of
    the app's source — not gitignored).
  - `src/ds-entry.ts` — library entry; re-exports the barrel and side-effect
    imports `./index.css` so Vite's lib build emits compiled CSS alongside
    the JS.
  - `vite.lib.config.ts` — Vite library-mode config. Externalizes only
    `react`/`react-dom` (and their runtimes); everything else (Radix,
    lucide-react, cva, sonner, next-themes) bundles in. Uses
    `vite-plugin-dts` for per-file `.d.ts` + a rolled-up `index.es.d.ts`.
  - `npm run build:ds` runs it → `dist-lib/` (gitignored, regenerated).
  - `package.json` gained `"module"`/`"types"` fields pointing at
    `dist-lib/index.es.js` / `dist-lib/index.es.d.ts` — required so the
    converter's `.d.ts` export-tracing (`findTypesRoot`/`projectFor` in
    `lib/dts.mjs`) resolves the real entry instead of falling back to a
    nonexistent `index.d.ts` at the package root (this caused a silent
    `[ZERO_MATCH]` the first run — 0 components found even though the JS
    bundle built fine via `--entry`).
  - Build/validate commands (run from `SmartFund.Web/`):
    `npm run build:ds && node .ds-sync/package-build.mjs --config .design-sync/config.json --node-modules ./node_modules --entry ./dist-lib/index.es.js --out ./ds-bundle && node .ds-sync/package-validate.mjs ./ds-bundle [--no-render-check]`

## Grouping

- The kit is a flat directory (`src/components/ui/*.tsx`, no subfolders), so
  the converter's default group-from-directory heuristic always collapses to
  `general`. Added `@category <Group>` JSDoc above each of the 28 root
  component declarations (Actions/Forms/Layout/Overlays/Feedback/
  Navigation/Data Display) to get meaningful Design System pane sections —
  see `leadingJsdoc()` in `lib/common.mjs` for the exact match rule (the
  JSDoc block must sit immediately above the matching `function <Name>(` /
  `const <Name> =` line).
- `Toaster`'s root declaration lives in `sonner.tsx` (filename doesn't match
  the component name) — pinned via `componentSrcMap.Toaster` in config.json.
- Subcomponents (e.g. `DialogTrigger`, `CardHeader`, `AlertDialogPortal` —
  ~109 of the 137 total exported symbols) do NOT inherit their parent's
  group; they all land in `general` because group derivation only runs for
  src-matched components and none of these fuzzy-match a standalone file.
  **Decision: left as-is.** Fixing this would mean pinning + JSDoc-tagging
  ~109 more individual exports for a cosmetic-only improvement (every
  component is fully functional regardless of which folder its card sits
  in). They're intentionally NOT scoped for authored previews either —
  composed examples render them inside their parent's story per §4.2's
  "leaf that throws outside its provider → compose inside parent" rule.

## Fonts

- `[FONT_MISSING]`: shipped CSS references `Inter`, `Inter Fallback`,
  `Geist Mono`, `Geist Mono Fallback`.
  - `Inter` is loaded at runtime via a Google Fonts `<link>` in
    `index.html` — added to `cfg.runtimeFontPrefixes` to suppress the
    warning (not a regression, matches the live app).
  - `Geist Mono` is referenced in the OKLCH theme (`src/index.css`) but is
    **not actually loaded anywhere in the live app either** — it already
    silently falls back to system monospace in production today. Accepted
    as a pre-existing substitute rather than wiring a font this sync didn't
    introduce. If SmartFund ever adds real Geist Mono loading, re-sync will
    need `cfg.extraFonts` pointed at the woff2.

## Render check

- Playwright + chromium-headless-shell were installed into `.ds-sync/`
  (gitignored) mid-run; the full render check ran clean modulo the items
  below.

## Preview authoring — all 28 root components

All 28 root components have authored `.design-sync/previews/<Name>.tsx`
files (no floor cards among the root set; a handful of subcomponents like
`SidebarMenuSkeleton` remain floor cards by design — see Grouping section).
Authoring was split: Button/Card/Table/Sidebar done solo by the orchestrator
and screenshot-graded (`.design-sync/.cache/review/*.grade.json` present for
these 4); the other 24 were authored by 4 parallel subagents (batches
A–D — Forms, Forms+Feedback, Overlays, Layout/Data). All 24 compiled clean
and captured successfully (`pendingGrade` capture state exists for all of
them in `.design-sync/.cache/review/*.json`), but **the run was cut short
before per-cell absolute grading (styled/complete/plausible) was completed
for those 24** — only the automated render-check (bad/thin/blank flags) was
used as the gate for them, not human-equivalent visual grading. A future
sync should read `_screenshots/review/<group>__<Name>.png` for those 24 and
write real `.grade.json` verdicts.

Known render-check findings from the final pass:
- **`Alert`, `Tabs`**: stories rendered wider than their grid cell →
  fixed via `cfg.overrides.<Name>: {"cardMode": "column"}`.
- **`Toaster`**: sonner's toast portal can't be presented in a grid cell →
  fixed via `cfg.overrides.Toaster: {"cardMode": "single", "primaryStory": "Success"}`.
- **`DropdownMenu`, `Popover`**: still render BLANK (<5KB PNG) despite being
  authored with `defaultOpen`/`open` forcing the open state, and despite
  `cardMode: "single"` already being set. Likely cause: Radix renders their
  content into a portal attached to `document.body`, which escapes the
  card's captured viewport/iframe bounds entirely rather than just
  overflowing it (a different failure mode than the column-mode fixes
  above). **Not fixed in this sync** (time-boxed) — next sync should try
  either a non-portal render (Radix's content components generally accept
  rendering without `Portal`, or a local `container` ref) or accept a
  simpler "closed trigger only" story for these two instead of forcing the
  open state.
- `SidebarMenuSkeleton` floor-card BLANK — expected, out of authored scope
  (see Grouping section).

## Gotchas (folded from batch learnings)

- `package-capture.mjs` hard-requires `ds-bundle/.stories-map.json`, which
  ONLY `package-build.mjs` writes. `ds-bundle/` is gitignored and can get
  wiped between sessions — if capture exits 2 with the usage line, run the
  full `npm run build:ds` → `package-build.mjs` → `package-validate.mjs`
  pipeline first (sequentially, never concurrent with any scoped
  `preview-rebuild`/`package-capture`), then scoped captures work again.
- Batch A (Input, Label, Textarea, Switch, Checkbox, Field) previews were
  cross-checked against real app usage (`EditTransactionSheet.tsx`,
  `BankRulesPage.tsx`) — realistic Naira/Nigerian-finance content, no
  foo/test placeholders. `Checkbox` needs `defaultChecked` on the Checked
  story or it renders blank.

- **Capture can race Radix enter animations on warm scoped runs.** The
  capture harness's `settle()` waits only for fonts/images; on a scoped
  `package-capture --components X` run everything is cached, the `?story=`
  page loads instantly, and the screenshot can fire while `animate-in` still
  has the overlay at opacity ~0 → a blank white PNG with NO pageerror. Full
  runs are usually slow enough to win the race. Diagnosis pattern: probe the
  card html in playwright with a 1500ms wait — if it renders there but the
  harness PNG is <5KB white, it's this race. Durable fix used for `Dialog`:
  the authored preview injects a `<style>` neutralizing
  `animation-duration/delay` on `[data-slot]` elements. Apply the same to
  any overlay preview that starts flaking.
- **`cardMode` override edits are presentation-only** (targeted
  `preview-rebuild.mjs` accepts them without `[CONFIG_STALE]`), but
  **`viewport` override edits re-key grades** and force a full
  `package-build.mjs`. Batch viewport changes together before rebuilding.
- The two prior "portal escapes capture bounds" blanks (`DropdownMenu`,
  `Popover`) were actually **missing anchors**: previews forced `defaultOpen`
  with no Trigger, so Radix popper had nothing to position against
  (`Dialog`/`Sheet` don't anchor, which is why they captured fine). Fixed by
  composing real `asChild` Button triggers — keep triggers in any
  popper-positioned overlay preview.

## Re-sync risks

- The `cssEntry` (`dist-lib/smartfund-web.css`) is regenerated by
  `npm run build:ds` from `src/index.css`'s Tailwind v4 auto content-scan —
  if Tailwind's automatic content detection ever needs scoping (e.g. it
  starts pulling in classes from the rest of the app bloating the bundle,
  or misses classes used only in `.design-sync/previews/`), there's no
  `tailwind.config.cjs` `content` array wired up in this v4 setup to fall
  back on (the existing `tailwind.config.cjs` at repo root is dead — v4's
  `@tailwindcss/postcss` plugin here has no `@config` directive pointing at
  it). Would need a `@source` directive in `src/index.css` if that happens.
- `dist-lib/` is gitignored and fully regenerated by `build:ds` — always
  rebuild before re-running the converter; never hand-edit anything under it.
- **Editing `.design-sync/config.json` (e.g. adding an override) forces a
  full rebuild and briefly invalidates every component's grade-key
  stamp** (`[CONFIG_STALE]`), which will race any parallel agent mid
  scoped-rebuild/capture. Batch all config changes together BEFORE fanning
  out subagents, not during — this cost real time in this sync (two
  avoidable mid-run config edits: the `Sidebar` `cardMode` override and the
  `Sidebar`/`src/components/Sidebar.tsx` name-collision fix).
- `Sidebar` (ui kit) collides by exported name with the unrelated top-level
  `src/components/Sidebar.tsx` — pinned via `componentSrcMap.Sidebar` to
  disambiguate. Any FUTURE component added to `src/components/ui/` should
  be checked against top-level `src/components/*.tsx` names for the same
  collision risk.
- 24 of 28 components have authored previews that were captured but never
  given a real absolute-rubric grade (see above) — treat those as
  "probably fine, not confirmed" until a future sync grades them properly.
