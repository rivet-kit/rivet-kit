# Package Audit: `@rivet-kit/react` (`v0.4.1`)

**Path:** `packages/react`  
**Role:** Official React 18 & 19 adapter implementing all 48 UI primitives and layout components with `Rk*` aliases, ESM/CJS builds, and SSR support.

---

## 1. Inline Code Documentation

- **Measured:** Only **2 of 57** source files contain JSDoc comments (`src/index.ts` and 1 utility/component).
- **Missing / Wrong:**
  - Almost every component file (`Button.tsx`, `DataTable.tsx`, `MultiSelect.tsx`, `Dialog.tsx`, `Drawer.tsx`, `Menu.tsx`, `AppNavbar.tsx`, `AppFooter.tsx`, `Toast.tsx`, etc.) has **zero** JSDoc comments on the exported component or its props interface.
  - Consumers rely entirely on `@rivet-kit/core` inherited `Base*Props` JSDoc; React-specific props (`onChange`, `onSort`, `onPageChange`, `onHide`, `rowClass`, `teleport`, `render` slots) have no inline docs.

## 2. Gaps in Code Implementation

- **Unlinked / No-op `filterCallback` in `DataTable.tsx:222`:** When a column passes a render-function `filter={({ filterCallback, closeMenu }) => ...}`, `DataTable.tsx` passes `filterCallback: () => {}` — a silent no-op! Callers expecting `filterCallback` to update table filter state receive nothing.
- **Non-deterministic Toast IDs (`Toast.tsx:42`):** Uses `const id = Date.now() + Math.random()` instead of a monotonic counter or `crypto.randomUUID()`, risking ID collisions during rapid batch toasts in the same millisecond.
- **`Select` with `multiple`:** Renders native `<select multiple>` rather than styled multi-select UX (documented for Vue3 in `#41`, not documented in React README).
- **`DataTable` `columns` array memoization:** `columns` is reconstructed on every render via `React.Children.forEach`, and passed as a dependency into `useMemo` (`sortedData`), which invalidates `sortedData` memoization on EVERY parent render!

## 3. Missing Tests

- **Current:** 16 test files, 143 passing tests; V8 coverage is **91.22% Statements, 81.27% Branches, 93.22% Functions, 94.09% Lines** (thresholds: 90/80/90/92).
- **Under-covered Files (below 90% Stmts or 80% Branch):**
  - `Column.tsx`: **50% Stmts / 0% Funcs / 50% Lines** (standalone `Column` render never invoked).
  - `MultiSelect.tsx`: **81.21% Stmts / 73.02% Branch / 79.48% Funcs / 87.28% Lines** (filter keyboard branches, chip remove disabled branch, scroll/resize repositioning, empty options).
  - `Menu.tsx`: **82.35% Stmts / 76.71% Branch / 80% Funcs / 83.11% Lines**.
  - `DataTable.tsx`: **84.44% Stmts / 69.54% Branch / 83.33% Funcs / 87.4% Lines** (controlled sort props, `sortValue`, `teleport={false}`, custom `empty` function, `tableStyle`, scroll/resize).
  - `Paginator.tsx` (71.42% Branch), `StatsCard.tsx` (74.28% Branch), `Accordion.tsx` (74.5% Branch), `Textarea.tsx` (75% Branch), `DataView.tsx` (77.77% Branch), `ToggleSwitch.tsx` (85.71% Stmts).

## 4. Boss-Files (Large / Hard-to-Maintain Files)

- `src/components/MultiSelect.tsx` — **458 lines (13.7 KB)**: Combines option resolution, keyboard state machine, portal/floating positioning, chip display, filter input, and hidden `<select>` serialization in one component. Should be split into sub-hooks (`useMultiSelectKeyboard`, `useFloatingPortal`) and subcomponents (`MultiSelectTrigger`, `MultiSelectPanel`).
- `src/components/DataTable.tsx` — **406 lines (13.8 KB)**: Combines sorting, pagination, portal filter popovers, header/body rendering, and empty/loading states in one file. Should extract `DataTableHeader` and `useDataTableFilterPopover`.
- `src/components/Menu.tsx` (216 LOC), `src/components/AppNavbar.tsx` (195 LOC), `src/components/Accordion.tsx` (179 LOC), `src/components/Toast.tsx` (176 LOC).

## 5. Stub or Placeholder Code

- `src/components/DataTable.tsx:222`: `filterCallback: () => {}` — genuine stub/no-op callback passed to user filter render functions.
- `src/components/MultiSelect.tsx:445`: `onChange={() => {}}` on hidden `<select multiple>` (intentional React controlled-element silencer, acceptable but undocumented).

## 6. TODOs / Outstanding Implementation

- **0** `TODO` / `FIXME` comments in `packages/react/src`.
- **Outstanding:** Implement or remove `filterCallback` in `DataTable.tsx`; fix `sortedData` `useMemo` invalidation; add React-specific testing docs (portalled `Dialog`/`Drawer`/`MultiSelect`/`DataTable`).

## 7. Missing Features

- `DataTable` lacks built-in client-side row filtering wiring (despite exposing `filterCallback` in `ColumnProps`), row selection (checkbox/radio), and expandable rows.
- `Toast` uses local module-level array store without a React Context provider option for isolated SSR request scopes (risk of cross-request leakage if `toastStore` is called during SSR).

## 8. Unlinked Features

- `ColumnProps.filter` passes `filterCallback: () => {}` which is never wired to any state or callback prop on `DataTable`.

## 9. E2E Untested Features

- Although `@rivet-kit/react` is the ONLY adapter backed by Playwright (`apps/test-harness`, 16 E2E specs), **28 of 48 components have zero browser E2E tests**: `AppNavbar`, `AppFooter`, `Avatar`, `Badge`, `Breadcrumb`, `Card`, `Carousel`, `Chip`, `DataView`, `Divider`, `Drawer`, `Fieldset`, `FloatLabel`, `HfIcon`, `Image`, `InlineMessage`, `Knob`, `Menu`, `Message`, `Paginator` (standalone), `Panel`, `PremiumBadge`, `ProgressBar`, `ProgressSpinner`, `Rating`, `Skeleton`, `StatsCard`, `Steps`, `Timeline`, `Toast`, `Toolbar`.

## 10. Performance

- **Bundle Size:** `dist/index.js` `89.28 KB` (`21.15 KB` gzip) <= `120 KB`; `dist/style.css` `86.29 KB` (`13.42 KB` gzip) <= `100 KB`.
- **Render Performance Issue:** In `DataTable.tsx`, `columns` is a fresh array literal on every render and is in `sortedData`'s `useMemo` dependency list (`[value, activeSortField, activeSortOrder, columns]`), defeating memoization and re-sorting all rows on every re-render!

---

## Definition of Done Scorecard

| DoD Criterion                | Status      | Notes                                                                                                     |
| :--------------------------- | :---------- | :-------------------------------------------------------------------------------------------------------- |
| 100% functional              | **Partial** | Works well overall, but `DataTable` `filterCallback` is a no-op and `sortedData` re-sorts every render.   |
| No design issues             | **No**      | Two >400 LOC boss-files (`MultiSelect.tsx`, `DataTable.tsx`); global mutable `toastStore` not SSR-scoped. |
| 100% test coverage           | **No**      | 91.22% Stmts / 81.27% Branch / 93.22% Funcs / 94.09% Lines.                                               |
| No gaps or stub code         | **No**      | `filterCallback: () => {}` in `DataTable.tsx:222`.                                                        |
| No placeholders              | **Pass**    | No UI placeholders.                                                                                       |
| 100% documented correctly    | **No**      | Missing testing docs for portals & `Select multiple` guidance.                                            |
| 100% in-code documentation   | **No**      | Only 2/57 source files have doc-comments.                                                                 |
| 100% E2E tested              | **No**      | ~20/48 components exercised in Playwright; 28 components have 0 E2E coverage.                             |
| 100% mutation tested         | **No**      | 0% of React files are mutated by Stryker.                                                                 |
| No code warnings             | **Pass**    | 0 `oxlint` warnings, 0 `lint:css` violations.                                                             |
| No type-issues               | **Pass**    | `tsc --noEmit` passes cleanly.                                                                            |
| Blackbox tested in cleanroom | **No**      | Packed tarball is not installed/tested in an isolated external React project.                             |

## Honest Conclusion

`@rivet-kit/react` is production-usable for common forms, buttons, dialogs, and tables, and passes 48/48 Node SSR + CJS checks, but it falls short of the 100% DoD due to minimal inline docs (2/57 files), ~81% branch coverage, 0% mutation testing, 28 E2E-untested components, two >400-line boss-files, and the unlinked `DataTable` `filterCallback` no-op.
