# DoD Plan: `@rivet-kit/solid`

**Audit Reference:** [`docs/audits/solid.md`](../audits/solid.md)

---

## Workstreams & Checklist

### 1. Close Implementation & Parity Gaps

- [ ] **Add `<Portal>` Support (`teleport = true`) to `Dialog.tsx` and `Drawer.tsx`:** Wrap overlay panels in `<Show when={props.teleport !== false && typeof document !== "undefined"} fallback={panel}><Portal>{panel}</Portal></Show>` so modals and drawers never clip inside `overflow: hidden` ancestors.
- [ ] **Upgrade `DataTable.tsx` (`#40` Parity):** Add column `filter` render prop + portalled `applyFloatingPosition` popover, outside-click dismissal (ignoring nested `MultiSelect` panels), Escape close, and focus-in/focus-return.
- [ ] **Upgrade `Menu.tsx` (74L -> Full Parity):** Add `popup` overlay mode with trigger anchoring, outside-click close, Escape close, and WAI-ARIA `ArrowDown`/`ArrowUp`/`Home`/`End` keyboard navigation.
- [ ] **SSR-Safe Toast Store & Core Parity:** Delegate `toastStore.ts` to `@rivet-kit/core`'s `createToastStore()` with an optional Solid Context provider for SSR request isolation; add `useAppBreakpoints` primitive and `rivetPreset` re-export in `src/index.ts`.

### 2. Refactor Boss-Files

- [ ] Split `src/components/MultiSelect.tsx` (`349` LOC) by extracting floating portal & keyboard navigation helpers into `src/utils/floatingPortal.ts` and `src/components/multiselect/`.
- [ ] Keep `src/components/DataTable.tsx` (`243` LOC) under `220` LOC by extracting `DataTableHeader.tsx` and `DataTableFilterPopover.tsx` when adding column filters.

### 3. 100% Inline & External Documentation

- [ ] Add JSDoc comments to all `52` source files (`0/52` currently documented).
- [ ] Expand `packages/solid/README.md` with SolidStart SSR setup (`server.js`/`server.cjs`), portalled overlay testing (`teleport={false}`), and `useToast()` usage.

### 4. Enable Coverage Gating & Reach 100% Unit Test Coverage

- [ ] Change `packages/solid/package.json` `"test:coverage"` from `"vitest run"` to `"vitest run --coverage"` and enforce V8 thresholds in `packages/solid/vitest.config.ts` (raise progressively from current `77.43%` Stmts / `60.08%` Branch / `81.24%` Lines -> `90%` -> `100%`).
- [ ] Write dedicated tests for every under-tested file:
  - [ ] `toastStore.ts` (currently `16.07%` Stmts / `0%` Branch) — add/remove/pause/resume/clear/timers.
  - [ ] `Slider.tsx` (currently `45.83%` Stmts / `36.66%` Branch) — single + range track/fill, clamping, accessible labels/valuetext.
  - [ ] `MultiSelect.tsx` (`54.11%` Stmts / `38.14%` Branch) — portal, outside click, keyboard nav, `showClear`, `display="chip"`, filter.
  - [ ] `AppFooter.tsx` (`25.21%`), `AppNavbar.tsx` (`51.06%`), `HfIcon.tsx` (`70.83%`), `Menu.tsx` (`74.41%`), `InputNumber.tsx` (`75%`), `Select.tsx` (`44.68%` Branch).

### 5. E2E, Mutation & Cleanroom Blackbox Verification

- [ ] Add SolidJS browser fixtures to Playwright E2E + Axe WCAG 2.1 AA covering all 48 components (currently `0%` browser E2E).
- [ ] Add Stryker mutation testing for `toastStore.ts` and stateful Solid helpers.
- [ ] Add a cleanroom external SolidJS / SolidStart Vite project installing packed `@rivet-kit/core` + `@rivet-kit/solid` `.tgz` tarballs, running `tsc --noEmit`, `vite build`, SSR check, and Playwright smoke check.

---

## Exit Verification Commands

```bash
npm run build --workspace=@rivet-kit/solid
npm run typecheck --workspace=@rivet-kit/solid
npm run lint
npm run test:coverage --workspace=@rivet-kit/solid
npm run test:blackbox
```
