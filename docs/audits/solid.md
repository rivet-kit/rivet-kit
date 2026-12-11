# Package Audit: `@rivet-kit/solid` (`v0.3.1`)

**Path:** `packages/solid`  
**Role:** Fine-grained reactive SolidJS adapter implementing all 48 UI primitives and layout components with `Rk*` aliases, client + SSR builds (`index.js`/`index.cjs`/`server.js`/`server.cjs`), and `toastStore` / `useToast`.

---

## 1. Inline Code Documentation

- **Measured:** **0 of 52** source files contain doc-comments (`/** ... */`).
- **Missing:** Zero inline JSDoc comments across all 48 components, `toastStore.ts`, `index.ts`, and `env.d.ts`.

## 2. Gaps in Code Implementation

- **Feature Parity Gaps vs React & Vue 3:**
  - `Menu.tsx` (**74 LOC** vs 216L React / 188L Vue3): Static inline `<ul role="menu">` only — lacks popup/overlay mode, trigger anchoring, outside-click dismissal, and ArrowUp/ArrowDown/Home/End keyboard navigation.
  - `DataTable.tsx` (**243 LOC** vs 406L React / 438L Vue3): Lacks column `filter` popover support and body portalling (`#40` not implemented in Solid).
  - `Dialog.tsx` (124 LOC) & `Drawer.tsx` (124 LOC): Render inline without `<Portal>` to `document.body` (`teleport` prop missing), risking clipping inside `overflow: hidden` or transformed containers.
- **Global Mutable Toast Store:** `toastStore.ts` uses module-level reactive signals without per-request SSR isolation.

## 3. Missing Tests

- **Critical CI Gap:** `packages/solid/package.json` defines `"test:coverage": "vitest run"` — **coverage is NOT measured or gated in CI!**
- **Actual V8 Coverage (measured manually):** **77.43% Statements, 60.08% Branches, 78.72% Functions, 81.24% Lines** across only 3 test files (58 tests).
- **Severely Under-tested Files:**
  - `toastStore.ts`: **16.07% Stmts / 0% Branch / 15.78% Funcs / 17.3% Lines** (timers, pause, resume, remove, clear completely untested!).
  - `AppFooter.tsx`: **25.21% Stmts / 43.18% Branch / 36.84% Lines**.
  - `Slider.tsx`: **45.83% Stmts / 36.66% Branch / 42.85% Lines** (new range mode completely untested!).
  - `AppNavbar.tsx`: **51.06% Stmts / 32.07% Branch / 65.11% Lines**.
  - `MultiSelect.tsx`: **54.11% Stmts / 38.14% Branch / 60.98% Lines** (keyboard nav, outside click, `showClear`, `display="chip"`, filter untested!).
  - `HfIcon.tsx`: **70.83% Stmts / 64.28% Funcs**.
  - `Menu.tsx`: **74.41% Stmts / 71.42% Funcs**.
  - `InputNumber.tsx`: **75% Stmts / 60% Branch / 69.56% Lines**.

## 4. Boss-Files (Large / Hard-to-Maintain Files)

- `src/components/MultiSelect.tsx` — **349 lines (11.6 KB)**: Combines portal rendering, positioning, keyboard handling, chips, clear button, and filter in one file.
- `src/components/DataTable.tsx` — **243 lines (8.1 KB)**: Moderate size, though would benefit from extracting header/sorting helpers once filter popovers are added.

## 5. Stub or Placeholder Code

- No explicit stubs or placeholders, though `Menu.tsx` and `DataTable.tsx` omit popup/filter features present in React and Vue 3.

## 6. TODOs / Outstanding Implementation

- **0** `TODO` / `FIXME` comments in `packages/solid/src`.
- **Outstanding:** Enable V8 coverage thresholds in `vitest.config.ts`, write thorough behavioral tests for `toastStore`, `Slider` (range), `MultiSelect`, `AppNavbar`, `AppFooter`, `InputNumber`, and `Menu`; add `<Portal>` to `Dialog`/`Drawer`; add column filter popovers to `DataTable`; add popup/keyboard nav to `Menu`.

## 7. Missing Features

- `Dialog` / `Drawer` `<Portal>` support (`teleport` prop).
- `DataTable` column filter popovers.
- `Menu` popup overlay mode and keyboard arrow navigation.
- `useAppBreakpoints` hook/primitive (present in React & Vue3).
- `rivetPreset` / theme helper re-export.

## 8. Unlinked Features

- `toastStore` / `useToast` is exported and wired into `Toast.tsx` but has 0% branch test coverage.

## 9. E2E Untested Features

- **100% of `@rivet-kit/solid` (48/48 components)** has **0 Playwright E2E tests** in Chromium. (Note: Solid IS verified in Node SSR 48/48 components + CJS `server.cjs` in `tests/blackbox/ssr-runner.mjs`.)

## 10. Performance

- **Bundle Size:** Client `dist/index.js` `89.03 KB` (`19.13 KB` gzip) <= `120 KB`; `dist/style.css` `95.38 KB` (`14.05 KB` gzip) <= `100 KB`; SSR `dist/server.js` `98.61 KB`, `dist/server.cjs` `125.83 KB`.
- **Runtime:** Fine-grained Solid signals avoid virtual DOM diffing; well suited for high-frequency updates once `DataTable` column memoization is kept clean.

---

## Definition of Done Scorecard

| DoD Criterion                | Status   | Notes                                                                                          |
| :--------------------------- | :------- | :--------------------------------------------------------------------------------------------- |
| 100% functional              | **No**   | Missing `Dialog`/`Drawer` portals, `DataTable` filter popovers, and `Menu` popup/keyboard nav. |
| No design issues             | **No**   | `MultiSelect.tsx` (349L), ungated coverage script, global SSR-unscoped `toastStore`.           |
| 100% test coverage           | **No**   | **77.43% Stmts / 60.08% Branch / 81.24% Lines** (not gated in `test:coverage`).                |
| No gaps or stub code         | **No**   | Feature parity gaps in `Menu`, `DataTable`, `Dialog`, `Drawer`.                                |
| No placeholders              | **Pass** | No placeholders found.                                                                         |
| 100% documented correctly    | **No**   | Missing SolidJS-specific SSR & testing documentation.                                          |
| 100% in-code documentation   | **No**   | **0/52** source files documented.                                                              |
| 100% E2E tested              | **No**   | **0%** Playwright browser E2E coverage.                                                        |
| 100% mutation tested         | **No**   | **0%** mutation testing.                                                                       |
| No code warnings             | **Pass** | 0 `oxlint` warnings, 0 `lint:css` violations.                                                  |
| No type-issues               | **Pass** | `tsc --noEmit` passes cleanly.                                                                 |
| Blackbox tested in cleanroom | **No**   | No external SolidStart/Vite cleanroom install test.                                            |

## Honest Conclusion

`@rivet-kit/solid` has clean TypeScript compilation and passes 48/48 Node SSR + CJS checks, but it is **not 100% DoD-complete**: branch coverage is only 60.08% (with `toastStore.ts` at 0% branch and `Slider.tsx` at 36.66%), inline docs are 0/52, Playwright E2E and mutation testing are 0%, and `Menu`/`DataTable`/`Dialog`/`Drawer` still trail React/Vue3 parity.
