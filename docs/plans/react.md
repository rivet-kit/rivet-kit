# DoD Plan: `@rivet-kit/react`

**Audit Reference:** [`docs/audits/react.md`](../audits/react.md)

---

## Workstreams & Checklist

### 1. Fix Implementation Gaps, Stubs & Performance

- [ ] **Fix `DataTable.tsx:222` stub (`filterCallback: () => {}`):** Either implement real filter state callback wiring (`onFilter` / `filters` prop passed to `DataTable` and invoked by `filterCallback`) or align `ColumnProps.filter` signature cleanly without a dead no-op callback.
- [ ] **Fix `DataTable.tsx` `sortedData` memoization bug:** Memoize `columns` with `useMemo(() => ..., [children])` so `sortedData` does not re-sort on every parent re-render.
- [ ] **Replace `Toast.tsx:42` `Date.now() + Math.random()`:** Migrate to `@rivet-kit/core`'s `createToastStore()` with monotonic IDs and add an optional `<ToastProvider store={...}>` React Context for SSR request isolation.
- [ ] Add `DataTable` row selection (`selection`, `onSelectionChange`, `selectionMode`) and expandable row support if required for full enterprise parity with Vue 3.

### 2. Decompose Boss-Files (Design)

- [ ] Split `src/components/MultiSelect.tsx` (`458` LOC) into:
  - `src/hooks/useFloatingPortal.ts` (shared with `DataTable` filter popover)
  - `src/components/multiselect/MultiSelectTrigger.tsx`
  - `src/components/multiselect/MultiSelectPanel.tsx`
  - `src/components/MultiSelect.tsx` (orchestrator <= 180 LOC)
- [ ] Split `src/components/DataTable.tsx` (`406` LOC) into:
  - `src/components/datatable/DataTableHeader.tsx`
  - `src/components/datatable/DataTableFilterPopover.tsx`
  - `src/components/DataTable.tsx` (orchestrator <= 180 LOC)

### 3. 100% Inline & External Documentation

- [ ] Add JSDoc comments (`/** ... */`) to all 48 component files, all React-specific prop interfaces (`onChange`, `onSort`, `onPageChange`, `onHide`, `teleport`, `rowClass`), and `src/hooks/*` (currently only 2/57 files documented).
- [ ] Update `packages/react/README.md` with:
  - Testing guide for portalled overlays (`Dialog`, `Drawer`, `MultiSelect`, `DataTable` filter popover + `teleport={false}`).
  - Range `Slider` and `DataTable` custom `sortField`/`sortFunction`/`sortValue` examples.
  - Guidance to use `<MultiSelect>` instead of `<Select multiple>`.

### 4. 100% Unit Test Coverage

- [ ] Close every coverage gap (currently `91.22%` Stmts / `81.27%` Branch / `93.22%` Funcs / `94.09%` Lines):
  - [ ] `Column.tsx` (currently `50%` Stmts / `0%` Funcs) — add standalone invocation test.
  - [ ] `DataTable.tsx` (currently `69.54%` Branch) — test controlled `sortField`/`sortOrder`, `sortValue`, `teleport={false}`, `empty` render function, `tableStyle`, scroll/resize reposition, outside-click with nested `MultiSelect`.
  - [ ] `MultiSelect.tsx` (currently `73.02%` Branch) — test filter keyboard nav (`ArrowDown`/`ArrowUp`/`Enter`/`Escape` in searchbox), disabled chip remove, `Tab` close, scroll/resize reposition, empty options.
  - [ ] `Menu.tsx` (`76.71%` Branch), `Paginator.tsx` (`71.42%` Branch), `StatsCard.tsx` (`74.28%` Branch), `Accordion.tsx` (`74.5%` Branch), `Textarea.tsx` (`75%` Branch), `DataView.tsx` (`77.77%` Branch), `ToggleSwitch.tsx` (`85.71%` Stmts).
- [ ] Raise `packages/react/vitest.config.ts` thresholds progressively to `100` across Statements, Branches, Functions, and Lines.

### 5. 100% E2E & Accessibility Testing

- [ ] Add Playwright E2E + Axe WCAG 2.1 AA + visual regression tests covering the **28 currently untested React components**: `AppNavbar`, `AppFooter`, `Avatar`, `Badge`, `Breadcrumb`, `Card`, `Carousel`, `Chip`, `DataView`, `Divider`, `Drawer`, `Fieldset`, `FloatLabel`, `HfIcon`, `Image`, `InlineMessage`, `Knob`, `Menu`, `Message`, `Paginator`, `Panel`, `PremiumBadge`, `ProgressBar`, `ProgressSpinner`, `Rating`, `Skeleton`, `StatsCard`, `Steps`, `Timeline`, `Toast`, `Toolbar`.
- [ ] Add light + dark visual regression snapshots for `DataControlsFixture` (range `Slider`, portalled `MultiSelect`, portalled `DataTable` filter).

### 6. Mutation Testing & Cleanroom Blackbox

- [ ] Add a React Stryker mutation config (`stryker.react.config.json`) mutating complex stateful components & hooks (`DataTable`, `MultiSelect`, `Menu`, `Dialog`, `Drawer`, `Accordion`, `Tabs`, `Toast`, `Slider`, `useAppBreakpoints`) with a `>= 85%` (target `100%`) threshold.
- [ ] Add a cleanroom Vite + React 19 external project test installing packed `@rivet-kit/core` + `@rivet-kit/react` `.tgz` tarballs, running `tsc --noEmit`, `vite build`, SSR `renderToString`, and Playwright smoke check.

---

## Exit Verification Commands

```bash
npm run build --workspace=@rivet-kit/react
npm run typecheck --workspace=@rivet-kit/react
npm run lint
npm run test:coverage --workspace=@rivet-kit/react
npm run test:e2e
npm run test:blackbox
```
