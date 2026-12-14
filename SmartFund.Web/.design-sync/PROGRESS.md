# /design-sync progress — SmartFund UI

Living checklist for the sync of `src/components/ui/` → claude.ai/design
project **SmartFund UI** (`7dfb9f91-149b-4958-b414-0dd95032a2f6`,
https://claude.ai/design/p/7dfb9f91-149b-4958-b414-0dd95032a2f6).
Update this file whenever a step completes or the run stops — it is the
resume point for any future session. Repo-specific gotchas live in
`NOTES.md`; this file is only run state.

## Where things stand (updated 2026-07-02)

### Done (prior sessions)
- [x] Config, lib build (`npm run build:ds` → `dist-lib/`), converter staged in `.ds-sync/`
- [x] All 28 root components have authored previews in `.design-sync/previews/`
- [x] `@category` JSDoc groups on all 28 root components
- [x] Button, Card, Table, Sidebar graded (`.cache/review/*.grade.json`)
- [x] `conventions.md` authored, wired via `readmeHeader`
- [x] Remote project created + first incremental batch pushed (Button, Card, Table + base files)

### Remaining (this session)
- [x] Fold `learnings/batch-a.md` into NOTES.md and delete it (upload blocker)
- [x] Full rebuild — `npm run build:ds` + `package-build.mjs` ran clean (137 components, 28 authored previews compiled)
- [x] Fix `DropdownMenu` + `Popover` blank captures — ROOT CAUSE was NOT the
  portal: both previews forced `defaultOpen` with no trigger, so Radix popper
  had no anchor to position against (Dialog/Sheet don't anchor, which is why
  they captured fine). Fixed by composing real triggers (`asChild` Buttons)
  into both stories; Popover viewport bumped 340x260 → 340x360 for
  trigger+panel. Config edit tripped `[CONFIG_STALE]` → second full
  package-build re-stamp (in progress)
- [x] `package-validate.mjs` full render check — 136/137 clean; triaged:
  Geist Mono + SidebarMenuSkeleton known-accepted; Card/Field `[GRID_OVERFLOW]`
  fixed via `cardMode: column`
- [x] All 28 components graded good (24 fresh + 4 carried forward).
  `Dialog` needed viewport 480x560 AND an animation-race fix (see NOTES.md
  "Capture can race Radix enter animations")
- [x] Validate `conventions.md` names against fresh build — all classes,
  tokens, and component names verify; no drift, file untouched
- [x] Final build as driver run (`resync.mjs`, no `--remote`) — verdict:
  137 added, 0 pendingGrade, 0 learningsUnmerged, render check 136/137
  (only known SidebarMenuSkeleton floor blank); 28 grades carried forward,
  0 cleared; contact sheets 1–9 eyeballed clean
- [x] `report_validate` filed (total 137, bad 1, thin 0, iterations 2);
  `.review.html` served locally for human review
- [x] Atomic upload COMPLETE: sentinel → 582 content files (6 chunks) →
  no deletes needed → sentinel re-arm → `_ds_sync.json` last; post-upload
  `list_files` verified all 584 files present

## SYNC COMPLETE (2026-07-02)

The project is **fully uploaded and anchored**:
https://claude.ai/design/p/7dfb9f91-149b-4958-b414-0dd95032a2f6

- 137 components live (28 with authored, graded-good previews; 109
  subcomponents on deliberate floor cards — authorable on any re-sync).
- `_ds_sync.json` anchor is uploaded → future re-syncs skip unchanged
  components ("Re-syncs are one command" in the skill; fetch the remote
  anchor to `.design-sync/.cache/remote-sync.json` and run `resync.mjs
  --remote` from `SmartFund.Web/`).
- Durable set to commit: `.design-sync/{config.json,NOTES.md,PROGRESS.md,
  conventions.md,previews/}` + `src/components/ui/index.ts`, `src/ds-entry.ts`,
  `vite.lib.config.ts`, package.json module/types fields, `@category` JSDoc
  in `src/components/ui/*.tsx`.
- Remaining known-accepted gaps: Geist Mono ships as system-font substitute
  (never loaded in the live app either); `SidebarMenuSkeleton` floor card
  renders blank (shimmer-only component, out of authored scope).
