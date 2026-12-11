# DoD Plan: `@rivet-kit/svelte`

**Audit Reference:** [`docs/audits/svelte.md`](../audits/svelte.md)

---

## Workstreams & Checklist

### 1. Close Critical Feature Parity & SSR Bugs

- [ ] **Fix SSR Hydration ID Bugs:** Replace all `Math.random()` ID generation in `Dialog.svelte`, `Drawer.svelte`, `MultiSelect.svelte`, and `toastStore.ts` with Svelte 5 `$props.id()` (and monotonic counters in `toastStore`).
- [ ] **Add Body Portalling (`teleport = true`) to `Dialog.svelte` and `Drawer.svelte`:** Reuse a shared Svelte `portal` action (`src/actions/portal.ts`) so modals and drawers never clip inside `overflow: hidden` or transformed containers, with `teleport={false}` opt-out for inline testing.
- [ ] **Upgrade `DataTable.svelte` (`#40` Parity):** Add column `#filter` snippet support with portalled `applyFloatingPosition` popovers, outside-click dismissal (ignoring nested `MultiSelect` portals), Escape close, and focus-in/focus-return.
- [ ] **Upgrade `Menu.svelte` (54L -> Full Parity):** Implement `popup` overlay mode with trigger anchoring, outside-click close, Escape close, and WAI-ARIA `ArrowDown`/`ArrowUp`/`Home`/`End` keyboard navigation.
- [ ] **Add Missing Core Re-exports:** Export `useAppBreakpoints` rune/store and `rivetPreset` from `packages/svelte/src/index.ts`; delegate `toastStore.ts` to `@rivet-kit/core`'s `createToastStore()`.

### 2. Refactor Boss-Files

- [ ] Extract `src/actions/portal.ts` and keyboard helper from `src/components/MultiSelect.svelte` (`313` LOC) to bring it under `220` LOC.

### 3. 100% Inline & External Documentation

- [ ] Add JSDoc comments to all `59` source files (`0/59` currently documented), documenting Svelte 5 `$bindable()` props, `Snippet` slots, and event callbacks.
- [ ] Write a complete `packages/svelte/README.md` covering Svelte 5 runes usage, SvelteKit SSR setup, portalled overlay testing, and `useToast()`.

### 4. Enable Coverage Gating & Reach 100% Unit Test Coverage

- [ ] Change `packages/svelte/package.json` `"test:coverage"` from `"vitest run"` to `"vitest run --coverage"` and configure V8 coverage thresholds in `packages/svelte/vitest.config.ts` (raise progressively from current `70.52%` Stmts / `47.19%` Branch -> `90%` -> `100%`).
- [ ] Write dedicated unit test suites for every under-tested area:
  - [ ] `toastStore.ts` (currently `16.07%` Stmts / `0%` Branch) — add/remove/pause/resume/clear/auto-dismiss timers.
  - [ ] `Slider.svelte` (currently `32.07%` Stmts / `20%` Branch) — single + range track/fill, clamping, accessible labels/valuetext.
  - [ ] `MultiSelect.svelte` (`52.17%` Stmts / `36.78%` Branch) — portal, outside click, keyboard nav, `showClear`, `display="chip"`, filter.
  - [ ] `AppFooter.svelte` (`25.22%`), `AppNavbar.svelte` (`53.33%`), `InputNumber.svelte` (`43.75%`), `HfIcon.svelte` (`62.02%`), `StatsCard.svelte` (`64.86%`), `Menu.svelte` (`66.66%`), `DataTable.svelte` (`83.2%`).

### 5. SSR, E2E, Mutation & Cleanroom Blackbox Verification

- [ ] **Add Svelte 5 to `tests/blackbox/ssr-runner.mjs`:** Render all 48 Svelte components via `svelte/server` `render()` to verify 48/48 Node SSR safety (currently 0%).
- [ ] **Remove `pkg !== "svelte"` skip** in `scripts/run-blackbox-e2e.mjs` once `.d.ts` and entry checks are verified for Svelte tarballs.
- [ ] Add Svelte 5 browser fixtures to Playwright E2E + Axe WCAG 2.1 AA across all 48 components.
- [ ] Add Stryker mutation testing for `toastStore.ts` and `src/actions/*.ts`.
- [ ] Add a cleanroom external SvelteKit / Vite+Svelte 5 project installing packed `.tgz` tarballs, running `svelte-check`, `vite build`, and Playwright smoke check.

---

## Exit Verification Commands

```bash
npm run build --workspace=@rivet-kit/svelte
npm run typecheck --workspace=@rivet-kit/svelte
npm run lint
npm run test:coverage --workspace=@rivet-kit/svelte
npm run test:blackbox
```
