# Package Audit: `@rivet-kit/svelte` (`v0.3.1`)

**Path:** `packages/svelte`  
**Role:** Native Svelte 5 runes adapter implementing all 48 UI primitives and layout components with `Rk*` aliases and `toastStore` / `useToast`.

---

## 1. Inline Code Documentation

- **Measured:** **0 of 59** source files contain doc-comments (`/** ... */`).
- **Missing:** Complete absence of inline JSDoc/TSDoc documentation across all 48 components, `toastStore.ts`, subcomponents (`Accordion*`, `Tab*`), and `index.ts`.

## 2. Gaps in Code Implementation

- **Major Feature Parity Gaps vs React & Vue 3:**
  - `Menu.svelte` (**54 LOC** vs 216L React / 188L Vue3): Static inline `<ul role="menu">` only — lacks popup/overlay mode, trigger positioning, outside-click dismissal, and ArrowUp/ArrowDown/Home/End keyboard navigation.
  - `DataTable.svelte` (**170 LOC** vs 406L React / 438L Vue3): Lacks column `#filter` snippet popovers and portalled filter menus entirely (`#40` not implemented for Svelte).
  - `Dialog.svelte` (127 LOC) & `Drawer.svelte` (119 LOC): Render inline in the DOM tree rather than portalling into `document.body` (`teleport` prop missing), so `overflow: hidden` or CSS `transform` ancestors can clip modals/drawers.
- **SSR Hydration Risk (`Math.random()` IDs):** `Dialog.svelte`, `Drawer.svelte`, `MultiSelect.svelte`, and `toastStore.ts` generate IDs with `Math.random()`, which causes SSR/client hydration ID mismatches in SvelteKit.

## 3. Missing Tests

- **Critical CI Gap:** `packages/svelte/package.json` defines `"test:coverage": "vitest run"` — **coverage is NOT measured or gated in CI!**
- **Actual V8 Coverage (measured manually):** **70.52% Statements, 47.19% Branches, 73.99% Functions, 72.33% Lines** across only 3 test files (62 tests).
- **Severely Under-tested Files:**
  - `toastStore.ts`: **16.07% Stmts / 0% Branch / 15.78% Funcs / 17.3% Lines** (timers, pause, resume, remove, clear are completely untested!).
  - `AppFooter.svelte`: **25.22% Stmts / 50% Branch / 35% Funcs / 33.92% Lines**.
  - `Slider.svelte`: **32.07% Stmts / 20% Branch / 22.22% Funcs / 47.05% Lines** (new range mode completely untested!).
  - `InputNumber.svelte`: **43.75% Stmts / 16.66% Branch**.
  - `MultiSelect.svelte`: **52.17% Stmts / 36.78% Branch / 50% Lines** (keyboard nav, outside click, `showClear`, `display="chip"`, filter untested!).
  - `AppNavbar.svelte`: **53.33% Stmts / 27.02% Branch**.
  - `HfIcon.svelte`: **62.02% Stmts / 56.92% Branch**.
  - `StatsCard.svelte`: **64.86% Stmts / 40% Branch**.
  - `Menu.svelte`: **66.66% Stmts / 47.61% Branch**.

## 4. Boss-Files (Large / Hard-to-Maintain Files)

- `src/components/MultiSelect.svelte` — **313 lines (10.0 KB)**: Moderately large; combines portal action, positioning, keyboard handling, chips, and filtering in one SFC.
- All other Svelte components are <= 170 LOC.

## 5. Stub or Placeholder Code

- No explicit stubs, though `Menu.svelte` and `DataTable.svelte` are significantly simplified compared to React/Vue3.

## 6. TODOs / Outstanding Implementation

- **0** `TODO` / `FIXME` comments in `packages/svelte/src`.
- **Outstanding:** Enable V8 coverage thresholds in `vitest.config.ts`, add Svelte SSR verification to `tests/blackbox/ssr-runner.mjs`, add `portal` support to `Dialog`/`Drawer`, add column filters to `DataTable`, add popup/keyboard nav to `Menu`, replace `Math.random()` IDs with Svelte 5 `$props.id()`.

## 7. Missing Features

- `Dialog` / `Drawer` body portalling (`teleport` prop).
- `DataTable` column filter popovers.
- `Menu` popup overlay mode and full arrow-key navigation.
- `useAppBreakpoints` composable (present in React & Vue3, absent in Svelte).
- `rivetPreset` / theme helper re-export in `src/index.ts`.

## 8. Unlinked Features

- `toastStore` / `useToast` is exported from `src/index.ts` and wired into `Toast.svelte`, but has 0% branch test coverage and is not verified in SvelteKit SSR.

## 9. E2E Untested Features

- **100% of `@rivet-kit/svelte` (48/48 components)** has **0 Playwright E2E tests** and **0 Node SSR render tests** (`tests/blackbox/ssr-runner.mjs` only tests `core`, `react`, `vue3`, `solid`).

## 10. Performance

- **Bundle Size:** `dist/index.js` `4.90 KB` (`0.79 KB` gzip) <= `25 KB` (re-export barrel; `.svelte` files are compiled by consumer's bundler); `dist/style.css` `95.38 KB` (`14.05 KB` gzip) <= `100 KB`.
- **Packaging Check Gap:** `scripts/run-blackbox-e2e.mjs` skips `.d.ts` and main entrypoint integrity checks for `svelte` (`pkg !== "svelte"`).

---

## Definition of Done Scorecard

| DoD Criterion                | Status   | Notes                                                                                                               |
| :--------------------------- | :------- | :------------------------------------------------------------------------------------------------------------------ |
| 100% functional              | **No**   | Missing `Dialog`/`Drawer` portals, `DataTable` filters, `Menu` popup/kbd, and `Math.random()` breaks SSR hydration. |
| No design issues             | **No**   | `MultiSelect.svelte` (313L), `Math.random()` IDs, ungated coverage script.                                          |
| 100% test coverage           | **No**   | **70.52% Stmts / 47.19% Branch / 72.33% Lines** (not even enabled in `test:coverage`).                              |
| No gaps or stub code         | **No**   | Feature parity gaps in `Menu`, `DataTable`, `Dialog`, `Drawer`.                                                     |
| No placeholders              | **Pass** | No placeholders found.                                                                                              |
| 100% documented correctly    | **No**   | Missing Svelte 5 snippet/runes API reference & testing guide.                                                       |
| 100% in-code documentation   | **No**   | **0/59** source files documented.                                                                                   |
| 100% E2E tested              | **No**   | **0%** Playwright E2E and **0%** SSR runner coverage.                                                               |
| 100% mutation tested         | **No**   | **0%** mutation testing.                                                                                            |
| No code warnings             | **Pass** | 0 `oxlint` warnings, 0 `svelte-check` warnings.                                                                     |
| No type-issues               | **Pass** | `svelte-check` passes cleanly.                                                                                      |
| Blackbox tested in cleanroom | **No**   | No external SvelteKit/Vite cleanroom install test.                                                                  |

## Honest Conclusion

`@rivet-kit/svelte` compiles and passes its 62 smoke/catalog tests, but it is **far from 100% production-ready**: 47.19% branch coverage, 0% inline docs, 0% E2E/SSR/mutation coverage, `Math.random()` SSR hydration bugs, and missing parity features in `Menu`, `DataTable`, `Dialog`, and `Drawer`.
