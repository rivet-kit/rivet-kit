# Package Audit: `@rivet-kit/test-harness` (`v0.1.0`)

**Path:** `apps/test-harness`  
**Role:** Internal Playwright E2E, Axe WCAG 2.1 AA, and visual-regression test harness app plus interactive component documentation playground.

---

## 1. Inline Code Documentation

- **Measured:** **0 of 11** source files contain doc-comments.
- **Missing:** No `apps/test-harness/README.md` explaining fixture routes (`?fixture=data-controls`, nav routes), visual snapshot update workflow, or how to add new framework fixtures.

## 2. Gaps in Code Implementation

- **Single-Framework Bias (React-Only Harness):** `apps/test-harness` mounts **only `@rivet-kit/react`**. Neither `@rivet-kit/vue3`, `@rivet-kit/svelte`, `@rivet-kit/solid`, nor `@rivet-kit/astro` has any browser fixture in the harness, which is why Vue 3 production bugs (`#39`–`#43`) escaped in-repo Playwright E2E!
- **Partial Component Coverage:** The 5 E2E fixtures (`ButtonsFixture`, `FormsFixture`, `OverlaysFixture`, `ComplexFixture`, `DataControlsFixture`) exercise ~20 of 48 components; 28 components are never mounted in Playwright E2E tests.

## 3. Missing Tests

- **0 unit tests** for the harness / `DocsPlayground` / `docRegistry` itself.
- **Playwright E2E tests** (`e2e/*.spec.ts`, 16 specs total) cover React fixtures only (`4` a11y, `5` visual, `3` consumer, `4` data-controls).

## 4. Boss-Files (Large / Hard-to-Maintain Files)

- `src/docs/docRegistry.tsx` — **1,875 lines (62.5 KB)**: The largest single file in the entire repository! Hardcodes documentation descriptions, prop tables, interactive React previews, and static React/Vue code snippets for components in one massive, hard-to-maintain file. Should be split into per-category or per-component registry modules (`src/docs/entries/*.tsx`) and hydrated from `rivet-kit-manifest.json`.
- `src/docs/DocsPlayground.tsx` — **279 lines (11.9 KB)**.

## 5. Stub or Placeholder Code

- 5 empty no-op handlers in `src/docs/docRegistry.tsx` (lines `1321`, `1322`, `1570`, `1602`, `1641`: `onSelect: () => {}`, `onChange={() => {}}`), leaving several interactive previews in `DocsPlayground` non-reactive when users interact with them.

## 6. TODOs / Outstanding Implementation

- **0** `TODO` / `FIXME` comments.
- **Outstanding:** Split `docRegistry.tsx` (1,875 LOC) into modular files; wire stateful previews in `docRegistry.tsx` instead of `() => {}`; expand fixtures to cover all 48 components; add sibling browser harness mounts for Vue 3, Svelte 5, and SolidJS.

## 7. Missing Features

- Multi-framework browser fixture routes (Vue 3, Svelte 5, SolidJS, Astro) so Playwright E2E and Axe-core verify every JS adapter in real Chromium.
- E2E fixtures for the 28 currently uncovered components (`AppNavbar`, `AppFooter`, `Menu`, `Toast`, `Drawer`, `Carousel`, `Timeline`, `Steps`, `Breadcrumb`, `Rating`, `Knob`, `Image`, `Fieldset`, `Panel`, `Toolbar`, `DataView`, `StatsCard`, etc.).

## 8. Unlinked Features

- `DocsPlayground` (`route === "docs"`) is rendered in `App.tsx`, but has **zero** Playwright E2E or Axe tests exercising it.

## 9. E2E Untested Features

- `DocsPlayground.tsx` and all previews in `docRegistry.tsx` (1,875 LOC) are untested by Playwright.
- `DataControlsFixture.tsx` is tested by `e2e/data-controls.spec.ts` (4 specs), while `visual.spec.ts` does not yet capture visual regression snapshots for the range `Slider` or portalled popovers.

## 10. Performance

- **Build Output:** `dist/assets/index-*.js` `354.41 KB` (`101.30 KB` gzip), `dist/assets/index-*.css` `92.65 KB` (`14.36 KB` gzip).
- Vite dev server boots quickly for Playwright (`e2e` 16 tests complete in `~3.9s`).

---

## Definition of Done Scorecard

| DoD Criterion                | Status      | Notes                                                                                                                      |
| :--------------------------- | :---------- | :------------------------------------------------------------------------------------------------------------------------- |
| 100% functional              | **Partial** | Works for the 16 React Playwright specs, but lacks Vue/Svelte/Solid/Astro fixtures and 5 doc previews have no-op handlers. |
| No design issues             | **No**      | Massive 1,875-line (`62.5 KB`) boss-file `src/docs/docRegistry.tsx`.                                                       |
| 100% test coverage           | **No**      | 0 unit tests; `DocsPlayground` untested.                                                                                   |
| No gaps or stub code         | **No**      | 5 `() => {}` no-op handlers in `docRegistry.tsx`.                                                                          |
| No placeholders              | **Pass**    | No placeholder text/stubs beyond empty handlers.                                                                           |
| 100% documented correctly    | **No**      | No `README.md`.                                                                                                            |
| 100% in-code documentation   | **No**      | **0/11** files documented.                                                                                                 |
| 100% E2E tested              | **No**      | Only ~20/48 React components and 0 Vue/Svelte/Solid/Astro components covered.                                              |
| 100% mutation tested         | **No**      | 0%.                                                                                                                        |
| No code warnings             | **Pass**    | 0 `oxlint` warnings.                                                                                                       |
| No type-issues               | **Pass**    | `tsc --noEmit` passes cleanly.                                                                                             |
| Blackbox tested in cleanroom | **N/A**     | Internal test harness app.                                                                                                 |

## Honest Conclusion

`apps/test-harness` reliably executes the 16 React Playwright/Axe/visual specs in ~4 seconds, but it **fails strict DoD** due to the 1,875-line `docRegistry.tsx` boss-file, 0% multi-framework browser coverage (Vue 3 / Svelte 5 / SolidJS / Astro), 28 uncovered components, and 0% inline docs.
