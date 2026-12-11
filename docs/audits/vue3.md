# Package Audit: `@rivet-kit/vue3` (`v0.4.1`)

**Path:** `packages/vue3`  
**Role:** Official Vue 3.4+/3.5+ adapter implementing all 48 UI primitives and layout components with `Rk*` aliases, `v-model` bindings, composables (`useSort`, `useFilter`, `usePagination`, `useAppBreakpoints`, `useToast`), ESM/CJS builds, and SSR support.

---

## 1. Inline Code Documentation

- **Measured:** **12 of 72** source files contain JSDoc comments.
- **Missing / Stale:**
  - Largest and most complex files (`DataTable.vue`, `MultiSelect.vue`, `compat.ts`, `Menu.vue`, `AppNavbar.vue`, `Dialog.vue`, `Drawer.vue`, `AppFooter.vue`, `Toast.vue`) have **zero** JSDoc comments.
  - `Paginator.vue:4` still mentions `"Replaces a placeholder that rendered..."` (historical migration note rather than clean API documentation).
  - `README.md` is strong (recently updated with the `#45` Testing Teleported Overlays & Toast section), though `v-model:sortField`, `v-model:sortOrder`, `sortField`/`sortFunction`/`sortValue` on `Column`, and range `Slider` props should be added to README examples.

## 2. Gaps in Code Implementation

- **Zero Real-Browser E2E Verification of Vue 3:** Although `@rivet-kit/vue3` was manually tested against a downstream production Vue 3 app (`#46`), **the monorepo itself has ZERO Playwright tests that mount `@rivet-kit/vue3` in Chromium** (`apps/test-harness` is React-only). Every Vue 3 bug (`#39`–`#43`) was only caught by happy-dom unit tests or external adoption!
- **Global Mutable Toast Store in `compat.ts`:** `toastStore` is a module-level reactive singleton; in SSR apps (Nuxt / Vite SSR), calling `useToast()` on the server can leak state across concurrent requests unless scoped per app instance.
- **`Select` with `multiple`:** Renders native `<select multiple>` instead of styled controls (now documented in `README.md` to use `<MultiSelect>`).

## 3. Missing Tests

- **Current:** 22 test files, 295 passing tests; V8 coverage is **93.02% Statements, 81.55% Branches, 93.85% Functions, 95.25% Lines** (thresholds: 92/80/88/92).
- **Under-covered Files (below 90% Stmts or 80% Branch):**
  - `TabList.vue`: **77.77% Stmts / 75% Branch / 83.33% Lines**.
  - `Menu.vue`: **81.33% Stmts / 66.66% Branch / 84.5% Lines**.
  - `MultiSelect.vue`: **84.53% Stmts / 75.12% Branch / 80.48% Funcs / 90.68% Lines**.
  - `Tabs.vue`: **85.71% Stmts / 62.5% Branch / 75% Funcs / 84.61% Lines**.
  - `useFilter.ts`: **87.87% Stmts / 80% Branch**.
  - `Drawer.vue`: **89.36% Stmts / 70.21% Branch**.
  - Several simple primitives have 50% branch coverage due to default-prop fallback branches (`Badge.vue`, `Divider.vue`, `InlineMessage.vue`, `Knob.vue`, `Message.vue`, `ProgressBar.vue`, `Steps.vue`, `Toolbar.vue`).

## 4. Boss-Files (Large / Hard-to-Maintain Files)

- `src/components/DataTable.vue` — **438 lines (14.3 KB)**: Manual `h()` render function combining column VNode flattening, controlled/uncontrolled sorting, filter popover teleporting/positioning, pagination, and body rendering. Should extract header rendering and filter popover helpers into dedicated modules.
- `src/components/MultiSelect.vue` — **417 lines (12.0 KB)**: Combines option resolution, keyboard state machine, typeahead, teleport positioning, chip rendering, and clear actions in one SFC. Should extract a `useMultiSelect` composable.
- `src/compat.ts` — **298 lines (8.4 KB)**: Mixes toast store, plugin installation (`installRivetKit`), and legacy compatibility aliases in one file.

## 5. Stub or Placeholder Code

- **None** found in `packages/vue3/src`.

## 6. TODOs / Outstanding Implementation

- **0** `TODO` / `FIXME` comments in `packages/vue3/src`.
- **Outstanding:** Public npm publish (`#37`) so downstream Vue 3 projects can `npm install @rivet-kit/vue3` anonymously without a GitHub token.

## 7. Missing Features

- `DataTable`: row selection, expandable rows, built-in column filter state wiring.
- SSR-safe per-app `provide`/`inject` Toast store option alongside global `toastStore`.
- Dedicated Vue 3 browser E2E test harness.

## 8. Unlinked Features

- `usePagination.ts` composable is exported and unit-tested, while `DataTable.vue` manages pagination state manually via `internalFirst` instead of reusing `usePagination`.

## 9. E2E Untested Features

- **100% of `@rivet-kit/vue3` components (48/48) are untested in Playwright / real Chromium** inside this repository. All 16 Playwright tests currently run against `@rivet-kit/react` only.

## 10. Performance

- **Bundle Size:** `dist/index.js` `116.99 KB` (`28.29 KB` gzip) against `130 KB` budget (~13 KB headroom); `dist/style.css` `88.62 KB` (`13.95 KB` gzip) <= `100 KB`.
- **Runtime:** `DataTable.vue` calls `columns()` multiple times per render pass (`headerCells`, `displayRows`, `bodyRows`, template check) instead of memoizing per render via `computed` or local variable inside the render function.

---

## Definition of Done Scorecard

| DoD Criterion                | Status      | Notes                                                                                                                     |
| :--------------------------- | :---------- | :------------------------------------------------------------------------------------------------------------------------ |
| 100% functional              | **Partial** | All `#38`–`#45` bugs fixed; `#37` public npm publish still blocks anonymous install.                                      |
| No design issues             | **No**      | Three boss-files (`DataTable.vue` 438L, `MultiSelect.vue` 417L, `compat.ts` 298L); `usePagination` unused by `DataTable`. |
| 100% test coverage           | **No**      | 93.02% Stmts / 81.55% Branch / 93.85% Funcs / 95.25% Lines.                                                               |
| No gaps or stub code         | **Pass**    | No stubs found.                                                                                                           |
| No placeholders              | **Pass**    | No placeholders found.                                                                                                    |
| 100% documented correctly    | **Partial** | Testing docs added (`#45`), but new DataTable sort & range Slider props need README coverage.                             |
| 100% in-code documentation   | **No**      | Only 12/72 source files have doc-comments.                                                                                |
| 100% E2E tested              | **No**      | **0/48** Vue 3 components tested in Playwright in this repo.                                                              |
| 100% mutation tested         | **No**      | 0% of Vue 3 files mutated by Stryker.                                                                                     |
| No code warnings             | **Pass**    | 0 `oxlint` warnings, 0 `lint:css` violations.                                                                             |
| No type-issues               | **Pass**    | `vue-tsc --noEmit` passes cleanly.                                                                                        |
| Blackbox tested in cleanroom | **No**      | No automated cleanroom Vue 3 project installing packed `.tgz` in CI (manual swap was done externally in `#46`).           |

## Honest Conclusion

`@rivet-kit/vue3` has the strongest unit test suite among the UI adapters (295 tests, 95.25% line coverage) and all known production bugs (`#39`–`#44`) are resolved. However, it fails the strict DoD primarily on **0% in-repo Playwright E2E**, **0% mutation testing**, **low inline documentation (12/72 files)**, **three large boss-files**, and **blocked public npm publishing (`#37`)**.
