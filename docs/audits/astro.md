# Package Audit: `@rivet-kit/astro` (`v0.3.1`)

**Path:** `packages/astro`  
**Role:** Zero-JS server-side rendered (SSR) Astro component adapter implementing 48 static HTML/CSS primitives and layout components with `Rk*` aliases.

---

## 1. Inline Code Documentation

- **Measured:** Only **1 of 51** source files contains doc-comments.
- **Missing:** All 48 `.astro` component files lack frontmatter JSDoc documentation explaining props, named slots, and zero-JS static limitations.

## 2. Gaps in Code Implementation

- **Zero-JS Static Limitations (Architectural vs Parity):**
  - Interactive components (`Dialog`, `Drawer`, `Menu`, `MultiSelect`, `Tabs`, `Accordion`, `DataTable` sorting/filtering/pagination, `Toast`, `Carousel`, `Rating`, `Password` visibility toggle) render static HTML markup only — no client-side `<script>` progressive enhancement or optional island hydration helpers are provided.
  - `DataTable.astro` (98 LOC) does not reuse `formatCellValue` / `sortTableRows` from `@rivet-kit/core`, so array-valued fields and natural sorting are not aligned with the other adapters.
  - `MultiSelect.astro` (63 LOC) does not implement `display="chip"`, `showClear`, or the fixed WAI-ARIA `role="listbox"` on `<ul>`.
- **Runtime Warning During Tests:** Every Vitest run emits `23:52:22 [WARN] Missing pages directory: src/pages`.

## 3. Missing Tests

- **Critical CI Gap:** `packages/astro/package.json` sets `"test:coverage": "vitest run"` — **code coverage is completely unmeasured and ungated!**
- **Current:** 3 test files (`button-permutations.test.ts`, `catalog.test.ts`, `components.test.ts`), 53 tests using Astro Container API.
- **Missing:** No tests for `Slider.astro` range mode (`--hf-slider-lo`/`--hf-slider-hi`, `Minimum`/`Maximum` labels), no tests for `AppFooter`/`AppNavbar` full prop permutations, no tests for array cells in `DataTable.astro`, no accessibility (axe) scans on rendered Astro HTML.

## 4. Boss-Files (Large / Hard-to-Maintain Files)

- **None.** Largest file is `AppFooter.astro` (133 LOC / 4.2 KB); all 51 files are concise and readable.

## 5. Stub or Placeholder Code

- No explicit `TODO`/`stub` markers, though interactive primitives (`Dialog`, `Drawer`, `MultiSelect`, `Menu`, `Toast`) are static HTML shells without client behavior.

## 6. TODOs / Outstanding Implementation

- **0** `TODO` / `FIXME` comments in `packages/astro/src`.
- **Outstanding:** Align `DataTable.astro` with `@rivet-kit/core`'s `formatCellValue`, fix `MultiSelect.astro` ARIA markup, silence `Missing pages directory: src/pages` warning, add Astro HTML axe-core tests, and add an isolated cleanroom Astro build check.

## 7. Missing Features

- Optional progressive-enhancement `<script>` behaviors (or documented island pairing with React/Vue/Svelte/Solid) for `Dialog`, `Drawer`, `Tabs`, `Accordion`, `AppNavbar` mobile menu, and `Password` toggle.
- `DataTable.astro` array cell formatting and `aria-sort` header markup.

## 8. Unlinked Features

- `@rivet-kit/core` runtime utilities (`formatCellValue`, `sortTableRows`) are not imported by `DataTable.astro`.

## 9. E2E Untested Features

- **100% of `@rivet-kit/astro` (48/48 components)** has **0 Playwright E2E tests** and is excluded from `tests/blackbox/ssr-runner.mjs`.

## 10. Performance

- **Bundle Size:** `dist/index.js` `4.30 KB` (`0.72 KB` gzip) <= `25 KB`; `dist/style.css` `95.38 KB` (`14.05 KB` gzip) <= `100 KB`.
- **Runtime:** Zero client JS shipped by default — excellent static page load performance.
- **Packaging Check Gap:** `scripts/run-blackbox-e2e.mjs` skips `.d.ts` and `index.js` checks for Astro (`pkg !== "astro"`).

---

## Definition of Done Scorecard

| DoD Criterion                | Status      | Notes                                                                                                                                        |
| :--------------------------- | :---------- | :------------------------------------------------------------------------------------------------------------------------------------------- |
| 100% functional              | **Partial** | Static SSR rendering works, but interactive primitives have no progressive enhancement and `DataTable`/`MultiSelect` lag behind `#39`–`#43`. |
| No design issues             | **Pass**    | Clean, small `.astro` files (max 133 LOC).                                                                                                   |
| 100% test coverage           | **No**      | Coverage is not measured or enforced (`test:coverage` runs `vitest run`).                                                                    |
| No gaps or stub code         | **No**      | Static-only shells for interactive widgets; `DataTable`/`MultiSelect` parity gaps.                                                           |
| No placeholders              | **Pass**    | No placeholders found.                                                                                                                       |
| 100% documented correctly    | **No**      | Needs clear documentation distinguishing static SSR vs island-hydrated components.                                                           |
| 100% in-code documentation   | **No**      | Only 1/51 files documented.                                                                                                                  |
| 100% E2E tested              | **No**      | **0%** Playwright E2E coverage.                                                                                                              |
| 100% mutation tested         | **No**      | **0%** mutation testing.                                                                                                                     |
| No code warnings             | **No**      | Astro Container emits `[WARN] Missing pages directory: src/pages` during test runs.                                                          |
| No type-issues               | **Pass**    | `astro check` passes (53 files, 0 errors, 0 warnings).                                                                                       |
| Blackbox tested in cleanroom | **No**      | No external Astro project installing the packed `.tgz` tarball.                                                                              |

## Honest Conclusion

`@rivet-kit/astro` is clean and fast for static SSR components (`Button`, `Card`, `Badge`, `StatsCard`, `AppFooter`), with zero type errors and zero boss-files, but it is **not 100% DoD-complete**: coverage is unmeasured, inline docs are nearly absent (1/51), there is 0% E2E/mutation/cleanroom testing, and interactive components lack progressive enhancement or documented island recipes.
