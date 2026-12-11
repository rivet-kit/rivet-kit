# DoD Plan: `@rivet-kit/vue3`

**Audit Reference:** [`docs/audits/vue3.md`](../audits/vue3.md)

---

## Workstreams & Checklist

### 1. Architecture, Boss-File Decomposition & Performance

- [ ] Split `src/components/DataTable.vue` (`438` LOC) into:
  - `src/components/datatable/renderHeader.ts`
  - `src/components/datatable/renderBody.ts`
  - `src/components/DataTable.vue` (orchestrator <= 180 LOC)
  - Memoize flattened `columns()` once per render pass instead of recomputing 4x per render.
  - Reuse `usePagination` composable instead of duplicating `internalFirst` logic (resolves unlinked `usePagination` finding).
- [ ] Split `src/components/MultiSelect.vue` (`417` LOC) by extracting keyboard navigation, filtering, and floating portal logic into `src/composables/useMultiSelect.ts`.
- [ ] Split `src/compat.ts` (`298` LOC) into `src/toastStore.ts` (delegating to `@rivet-kit/core`'s `createToastStore()` with Vue `provide`/`inject` SSR isolation) and `src/plugin.ts` (`installRivetKit`).

### 2. 100% Inline & External Documentation

- [ ] Add JSDoc comments across the remaining 60 undocumented files in `packages/vue3/src/` (currently only `12/72` documented), prioritizing `DataTable.vue`, `MultiSelect.vue`, `Menu.vue`, `AppNavbar.vue`, `AppFooter.vue`, `Dialog.vue`, `Drawer.vue`, `Toast.vue`, and `compat.ts`.
- [ ] Clean up historical migration comment in `Paginator.vue:4`.
- [ ] Add examples for `v-model:sortField`, `v-model:sortOrder`, `<Column sort-field="..." :sort-function="..." />`, and range `<Slider>` to `packages/vue3/README.md`.

### 3. 100% Unit Test Coverage

- [ ] Close remaining gaps (currently `93.02%` Stmts / `81.55%` Branch / `93.85%` Funcs / `95.25%` Lines):
  - [ ] `TabList.vue` (`77.77%` Stmts), `Menu.vue` (`81.33%` Stmts / `66.66%` Branch), `MultiSelect.vue` (`84.53%` Stmts / `75.12%` Branch), `Tabs.vue` (`85.71%` Stmts / `62.5%` Branch), `useFilter.ts` (`87.87%` Stmts), `Drawer.vue` (`89.36%` Stmts / `70.21%` Branch).
  - [ ] Cover default/fallback prop branches in `Badge`, `Breadcrumb`, `Chip`, `Divider`, `InlineMessage`, `Knob`, `Message`, `Panel`, `ProgressBar`, `Rating`, `Steps`, `Timeline`, `Toolbar`.
- [ ] Raise `packages/vue3/vitest.config.ts` thresholds progressively to `100` across all 4 metrics.

### 4. 100% Real-Browser Playwright E2E Coverage (Currently 0%)

- [ ] Add a Vue 3 browser fixture app/route (either inside `apps/test-harness` or a dedicated `apps/test-harness-vue3`) mounting **all 48 `@rivet-kit/vue3` components** in real Chromium.
- [ ] Add Playwright E2E + Axe WCAG 2.1 AA specs verifying:
  - `#39`–`#44` scenarios directly against Vue 3 (`DataTable` array cells, portalled filter popover with 10-option `MultiSelect`, `MultiSelect` inside `overflow: hidden` card + keyboard + Axe, range `Slider` track/fill in light & dark mode, keyboard-only sortable headers + `aria-sort`).
  - All 48 components rendered in light & dark modes with 0 Axe violations and interactive smoke checks (`Dialog`/`Drawer` focus trap + scroll lock, `Menu` popup, `Toast` auto-dismiss/pause, `AppNavbar` mobile drawer, `Tabs`, `Accordion`).

### 5. Mutation Testing & Cleanroom Blackbox

- [ ] Add a Vue 3 Stryker mutation config mutating `src/composables/*.ts` (`useSort`, `useFilter`, `usePagination`, `useAppBreakpoints`, `useMultiSelect`) and `toastStore.ts` with `>= 85%` (target `100%`) threshold.
- [ ] Add a cleanroom Vite + Vue 3.5 external project test installing packed `@rivet-kit/core` + `@rivet-kit/vue3` `.tgz` tarballs, running `vue-tsc --noEmit`, `vite build`, Vue SSR `renderToString`, and Playwright smoke test.
- [ ] Verify `#37` & `#46` completion once `npm install @rivet-kit/vue3` works anonymously from `registry.npmjs.org`.

---

## Exit Verification Commands

```bash
npm run build --workspace=@rivet-kit/vue3
npm run typecheck --workspace=@rivet-kit/vue3
npm run lint
npm run test:coverage --workspace=@rivet-kit/vue3
npm run test:e2e
npm run test:blackbox
```
