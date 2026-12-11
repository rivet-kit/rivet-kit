# Package Audit: `@rivet-kit/landing` (`v0.1.0`)

**Path:** `apps/landing`  
**Role:** Public GitHub Pages marketing & interactive showcase site for Rivet Kit (built with Vite + React + `@rivet-kit/react`).

---

## 1. Inline Code Documentation

- **Measured:** **0 of 14** source files contain doc-comments.
- **Missing:** No `apps/landing/README.md`, no JSDoc comments on sections, data schemas, or playground state helpers.

## 2. Gaps in Code Implementation

- **Critical Type-Safety Bypass (`// @ts-nocheck`):** **9 of 14 source files** — `App.tsx`, `data/components.ts`, `data/features.ts`, `sections/ArchitectureSection.tsx`, `sections/CatalogSection.tsx`, `sections/ComparisonSection.tsx`, `sections/HeroSection.tsx`, `sections/IconBrowserSection.tsx`, and `sections/PlaygroundSection.tsx` — have `// @ts-nocheck` on line 1! Consequently, `npm run typecheck --workspace=@rivet-kit/landing` (`tsc --noEmit`) **skips type-checking almost the entire application**.
- **Broken GitHub Pages Deployment:** Workflow `Deploy Landing Page to GitHub Pages` run [48665847933](https://github.com/rivet-kit/rivet-kit/actions/runs/48665847933) failed on `d3a838c` with `Error: No artifacts named "github-pages" were found for this workflow run`.

## 3. Missing Tests

- **0 unit tests** (`package.json` has no `test` or `test:coverage` script).
- **0 Playwright E2E / visual / Axe accessibility tests** for the landing page.

## 4. Boss-Files (Large / Hard-to-Maintain Files)

- `src/data/components.ts` — **645 lines (18.3 KB)**: Large hand-maintained component catalog duplicating metadata already exported in `rivet-kit-manifest.json`!
- `src/sections/PlaygroundSection.tsx` — **498 lines (18.4 KB)**: Monolithic interactive playground section combining multiple unrelated component demos in one file.
- `src/styles/utilities.css` (373 LOC) and `src/App.tsx` (372 LOC).

## 5. Stub or Placeholder Code

- `src/sections/PlaygroundSection.tsx:261`: `<Chip label="Encrypted" removable onRemove={() => {}} />` — silent no-op remove handler so clicking remove on the chip does nothing.

## 6. TODOs / Outstanding Implementation

- **0** `TODO` / `FIXME` comments.
- **Outstanding:** Remove all 9 `// @ts-nocheck` directives and fix underlying TypeScript errors; fix `deploy-pages.yml` artifact upload/deploy failure (`48665847933`); wire `PlaygroundSection.tsx:261` chip removal state; add smoke + Axe E2E tests for the landing site.

## 7. Missing Features

- Dynamic consumption of `rivet-kit-manifest.json` (instead of manually duplicating 645 lines of component metadata in `data/components.ts`).
- Automated accessibility & responsive mobile E2E verification.

## 8. Unlinked Features

- `data/components.ts` is disconnected from `rivet-kit-manifest.json`, creating drift risk whenever components or props evolve.

## 9. E2E Untested Features

- **100% of `apps/landing`** (hero, catalog search/filter, icon browser, interactive playground, dark/light theme switcher, mobile layout, newsletter form) is **completely untested in Playwright**.

## 10. Performance

- **Build Output:** `dist/assets/index-*.js` `336.11 KB` (`97.80 KB` gzip), `dist/assets/index-*.css` `115.97 KB` (`17.45 KB` gzip), plus 7 Inter WOFF2 font subsets (`~215 KB` total).
- **Opportunity:** Route/section lazy-loading (`React.lazy` for `PlaygroundSection` / `IconBrowserSection`) would significantly reduce initial JS parse/download size.

---

## Definition of Done Scorecard

| DoD Criterion                | Status   | Notes                                                                                                 |
| :--------------------------- | :------- | :---------------------------------------------------------------------------------------------------- |
| 100% functional              | **No**   | GitHub Pages deploy is failing (`48665847933`); chip remove in playground is a no-op.                 |
| No design issues             | **No**   | 9/14 files use `// @ts-nocheck`; 645L duplicated `data/components.ts` + 498L `PlaygroundSection.tsx`. |
| 100% test coverage           | **No**   | **0%** (0 tests).                                                                                     |
| No gaps or stub code         | **No**   | Empty `onRemove={() => {}}` handler in `PlaygroundSection.tsx:261`.                                   |
| No placeholders              | **Pass** | No placeholder text/stubs beyond the empty handler.                                                   |
| 100% documented correctly    | **No**   | No `README.md`.                                                                                       |
| 100% in-code documentation   | **No**   | **0/14** files documented.                                                                            |
| 100% E2E tested              | **No**   | **0%** Playwright E2E or Axe coverage.                                                                |
| 100% mutation tested         | **No**   | **0%**.                                                                                               |
| No code warnings             | **Pass** | 0 `oxlint` warnings.                                                                                  |
| No type-issues               | **No**   | Type-checking is bypassed via `// @ts-nocheck` on 9 of 14 files.                                      |
| Blackbox tested in cleanroom | **N/A**  | Internal workspace app (not published to npm).                                                        |

## Honest Conclusion

`apps/landing` builds cleanly via Vite, but it **fails strict DoD** on type safety (9/14 files `@ts-nocheck`), test/E2E coverage (0%), boss-files (`data/components.ts`, `PlaygroundSection.tsx`), and broken GitHub Pages deployment (`48665847933`).
