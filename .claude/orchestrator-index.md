# Rivet Kit — Nexus Orchestrator Task Master Index

This document tracks all active and planned remediation initiatives for **Rivet Kit** driven by the [Quality Audit (2026-10-15)](file:///Users/rex-fab-alt/Documents/private/rivet-kit/docs/rivet_kit_quality_audit.md).

---

## 1. Plan Registry

| Plan                                                                                        | Wave | Title                                                    | Tasks |   Status    | Focus Area                                                 |
| :------------------------------------------------------------------------------------------ | :--: | :------------------------------------------------------- | :---: | :---------: | :--------------------------------------------------------- |
| [PLAN-001](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/plans/PLAN-001.md) |  1   | Foundation, Landing Honesty & Core Contract              |   5   |  completed  | Honesty, adapter quarantine, severity contract, CI gates   |
| [PLAN-002](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/plans/PLAN-002.md) |  2   | Single Design System & Tailwind Elimination              |   7   |  completed  | Theme tokens, glyph table, style.css split, Tailwind purge |
| [PLAN-003](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/plans/PLAN-003.md) |  3   | Boss File Decomposition & Vue/React Architectural Parity |   6   | in-progress | 1 file per component, Vue core props, split App.tsx        |
| [PLAN-004](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/plans/PLAN-004.md) |  4   | Overlay Semantics, Accessibility & State Hardening       |   4   |   planned   | Portal, focus trap, Escape, Toast timers, APG navigation   |
| [PLAN-005](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/plans/PLAN-005.md) |  5   | Testing to Definition of Done & Quality Gates            |   8   |   planned   | 100% React/Vue tests, contract tests, Playwright, Axe      |
| [PLAN-006](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/plans/PLAN-006.md) |  6   | Package Documentation, JSDoc & Landing Rebuild           |   4   |   planned   | 52 TSDoc files, package READMEs, landing dogfooding        |
| [PLAN-007](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/plans/PLAN-007.md) |  7   | Adapter Quarantine, Svelte 5 Modernization & Parity      |   6   |   planned   | Svelte 5 runes, Astro check, Solid tsup build, DoD audit   |

---

## 2. Complete Task Registry (TASK-001 .. TASK-040)

| Task         |   Plan   | Wave | Domain      | Priority | Status | Dependencies                      | Verification Command                                                                           | Description                                                                                                              |
| :----------- | :------: | :--: | :---------- | :------: | :----: | :-------------------------------- | :--------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------- |
| **TASK-001** | PLAN-001 |  1   | landing     |   High   | `done` | None                              | `npm run build --workspace=@rivet-kit/landing`                                                 | Correct false landing page claims, remove "Simulating...", replace hard-coded test counters                              |
| **TASK-002** | PLAN-001 |  1   | release     |   High   | `done` | TASK-001                          | `npm run format:check && npm run lint`                                                         | Formally quarantine Astro/Svelte/Solid as experimental and decouple from release pipeline                                |
| **TASK-003** | PLAN-001 |  1   | core        |   High   | `done` | None                              | `npm run typecheck --workspace=@rivet-kit/core`                                                | Standardize on unified `severity` vocabulary and deprecate `variant` color aliases                                       |
| **TASK-004** | PLAN-001 |  1   | core        |   High   | `done` | TASK-003                          | `npm run typecheck --workspace=@rivet-kit/core`                                                | Eliminate `\| string` union widenings, duplicate size aliases, `subTitle` duplicate, type `token` as `IconToken`         |
| **TASK-005** | PLAN-001 |  1   | ci/qa       |   High   | `done` | TASK-002, TASK-004                | `npm run lint && npm run format:check && npm run typecheck`                                    | Configure CI quality gates enforcing coverage thresholds, oxlint, oxfmt, and strict typecheck                            |
| **TASK-006** | PLAN-002 |  2   | styling     |   High   | `done` | TASK-004                          | `npm run build --workspace=@rivet-kit/core`                                                    | Move all light & dark theme tokens into `@rivet-kit/core/theme.css` and delete duplicates                                |
| **TASK-007** | PLAN-002 |  2   | core/icons  |   High   | `done` | TASK-004                          | `npm test --workspace=@rivet-kit/core`                                                         | Extract 47 SVG glyphs into core data registry; refactor HfIcon in Vue and React to ~40 LOC generic renderers             |
| **TASK-008** | PLAN-002 |  2   | styling     |   High   | `done` | TASK-006                          | `npm run build --workspace=@rivet-kit/core`                                                    | Split monolithic `style.css` into modular component stylesheets and define all missing `hf-*` classes                    |
| **TASK-009** | PLAN-002 |  2   | tooling     |   High   | `done` | TASK-008                          | `node scripts/check-css-classes.mjs`                                                           | Build automated CSS class validator script asserting all adapter classes exist in core CSS                               |
| **TASK-010** | PLAN-002 |  2   | react       |   High   | `done` | TASK-008, TASK-009                | `npm test --workspace=@rivet-kit/react`                                                        | Purge Tailwind classes from React Form Controls and bind core CSS classes                                                |
| **TASK-011** | PLAN-002 |  2   | react       |   High   | `done` | TASK-008, TASK-009                | `npm test --workspace=@rivet-kit/react`                                                        | Purge Tailwind classes from React Displays & Overlays and bind core CSS classes                                          |
| **TASK-012** | PLAN-002 |  2   | vue3        |   High   | `done` | TASK-006                          | `npm test --workspace=@rivet-kit/vue3`                                                         | Replace hard-coded colors in Vue scoped styles with CSS tokens; verify WCAG AA contrast                                  |
| **TASK-013** | PLAN-003 |  3   | react       |   High   | `todo` | TASK-010, TASK-011                | `npm test --workspace=@rivet-kit/react`                                                        | Decompose React multi-component files for Data & Navigation: extract Column, DataView, Paginator, Timeline               |
| **TASK-014** | PLAN-003 |  3   | react       |   High   | `todo` | TASK-010, TASK-011                | `npm test --workspace=@rivet-kit/react`                                                        | Decompose React multi-component files for Feedback & Media: extract Carousel, Spinner, Skeleton, InlineMessage           |
| **TASK-015** | PLAN-003 |  3   | react       |   High   | `todo` | TASK-004, TASK-013, 014           | `npm run typecheck --workspace=@rivet-kit/react`                                               | Eliminate all 6 `any` types in React components and extend core types                                                    |
| **TASK-016** | PLAN-003 |  3   | vue3        |   High   | `todo` | TASK-004                          | `npm run typecheck --workspace=@rivet-kit/vue3`                                                | Migrate 36 Vue components from local `interface Props` to import and extend core base props                              |
| **TASK-017** | PLAN-003 |  3   | landing     |   High   | `todo` | TASK-001                          | `npm run build --workspace=@rivet-kit/landing`                                                 | Decompose 1,169-line `App.tsx` into modular sections (Hero, Comparison, Icons, Playground, Catalog) + data files         |
| **TASK-018** | PLAN-003 |  3   | vue3        |   High   | `todo` | TASK-016                          | `npm test --workspace=@rivet-kit/vue3`                                                         | Decompose boss files `AppNavbar.vue` and `DataTable.vue` into composables and subcomponents                              |
| **TASK-019** | PLAN-004 |  4   | overlays    |   High   | `todo` | TASK-008, TASK-011                | `npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3`                | Implement native portal, Escape key, backdrop click, focus trap, focus restoration, body scroll lock for Dialog & Drawer |
| **TASK-020** | PLAN-004 |  4   | feedback    |   High   | `todo` | TASK-008, TASK-011                | `npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3`                | Fix Toast lifecycle: timer cleanup on unmount, pause on hover, stacking, eliminate Vue `inject()` test warnings          |
| **TASK-021** | PLAN-004 |  4   | a11y        |   High   | `todo` | TASK-010, TASK-011                | `npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3`                | Implement WAI-ARIA APG keyboard navigation (arrow keys, Home/End) for Menu, Tabs, Accordion, Rating, Slider, MultiSelect |
| **TASK-022** | PLAN-004 |  4   | composables |  Medium  | `todo` | TASK-004                          | `npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3`                | Unify responsive breakpoints logic between React and Vue with 100% test coverage                                         |
| **TASK-023** | PLAN-005 |  5   | react/qa    |   High   | `todo` | TASK-010, 011, 013, 014, 015      | `npm run test:coverage --workspace=@rivet-kit/react`                                           | Expand React unit test suite to 100% statement, branch, function, and line coverage                                      |
| **TASK-024** | PLAN-005 |  5   | vue3/qa     |   High   | `todo` | TASK-012, 016, 018, 020           | `npm run test:coverage --workspace=@rivet-kit/vue3`                                            | Close remaining Vue 3 coverage gaps (6% stmt, 17% branch) to 100% and enforce Vitest coverage thresholds                 |
| **TASK-025** | PLAN-005 |  5   | core/qa     |   High   | `todo` | TASK-003, TASK-004, TASK-006      | `npm test --workspace=@rivet-kit/core`                                                         | Add core contract type tests (`expectTypeOf`) and theme token / CSS variable tests                                       |
| **TASK-026** | PLAN-005 |  5   | parity/qa   |   High   | `todo` | TASK-013, 014, 016, 025           | `npm run test:parity`                                                                          | Build shared cross-framework parity test suite asserting equivalent DOM element hierarchy and ARIA attributes            |
| **TASK-027** | PLAN-005 |  5   | harness     |   High   | `todo` | TASK-006, 008, 010, 011           | `npm run build --workspace=@rivet-kit/test-harness`                                            | Create dedicated component test fixture & showcase app (`apps/test-harness`) for automated E2E & visual testing          |
| **TASK-028** | PLAN-005 |  5   | e2e/a11y    |   High   | `todo` | TASK-019, 020, 021, 027           | `npx playwright test --project=a11y`                                                           | Implement Playwright E2E tests integrated with `@axe-core/playwright` asserting 0 WCAG 2.1 AA violations                 |
| **TASK-029** | PLAN-005 |  5   | visual/qa   |  Medium  | `todo` | TASK-027, TASK-028                | `npx playwright test --project=visual`                                                         | Implement automated visual regression tests comparing light and dark theme screenshots across viewports                  |
| **TASK-030** | PLAN-005 |  5   | mutation    |  Medium  | `todo` | TASK-023, TASK-024, TASK-025      | `npx stryker run`                                                                              | Configure Stryker mutation testing for core, react, and vue3 packages targeting $\ge 90\%$ mutation score                |
| **TASK-031** | PLAN-006 |  6   | core/docs   |   High   | `todo` | TASK-004                          | `npm run typecheck --workspace=@rivet-kit/core`                                                | Add comprehensive TSDoc/JSDoc comments to all 52 core `*.types.ts` files with prop descriptions and examples             |
| **TASK-032** | PLAN-006 |  6   | docs        |   High   | `todo` | TASK-002, TASK-006                | `npm run format:check`                                                                         | Create comprehensive `README.md` for all 6 packages (Installation, CSS imports, examples, API reference)                 |
| **TASK-033** | PLAN-006 |  6   | docs-site   |  Medium  | `todo` | TASK-027, TASK-031                | `npm run build --workspace=@rivet-kit/test-harness`                                            | Build lightweight interactive documentation site with live code playground and copyable prop tables                      |
| **TASK-034** | PLAN-006 |  6   | landing     |   High   | `todo` | TASK-006, 008, 010, 011, 017      | `npm run build --workspace=@rivet-kit/landing`                                                 | Rebuild landing page directly using verified Rivet Kit components, removing the 702-LOC custom patch stylesheet          |
| **TASK-035** | PLAN-007 |  7   | svelte      |   High   | `todo` | TASK-004, TASK-007, TASK-008      | `npm run build --workspace=@rivet-kit/svelte`                                                  | Modernize Svelte adapter to modern Svelte 5 runes syntax (`$props()`, snippets) and configure `svelte-package`           |
| **TASK-036** | PLAN-007 |  7   | svelte/qa   |   High   | `todo` | TASK-035                          | `npm run typecheck --workspace=@rivet-kit/svelte && npm test --workspace=@rivet-kit/svelte`    | Install real `svelte-check`, configure Vitest with `@testing-library/svelte`, and eliminate loose shims                  |
| **TASK-037** | PLAN-007 |  7   | astro       |   High   | `todo` | TASK-004, TASK-007, TASK-008      | `npm run build --workspace=@rivet-kit/astro && npm run typecheck --workspace=@rivet-kit/astro` | Install `astro`, configure build pipeline and `astro check`, remove Tailwind classes, wire `HfIcon` to core glyphs       |
| **TASK-038** | PLAN-007 |  7   | solid       |   High   | `todo` | TASK-004, TASK-007, TASK-008      | `npm run build --workspace=@rivet-kit/solid && npm test --workspace=@rivet-kit/solid`          | Configure Solid adapter build via `tsup` solid preset, remove loose index signatures, and add Vitest suite               |
| **TASK-039** | PLAN-007 |  7   | adapters    |   High   | `todo` | TASK-035, TASK-037, TASK-038      | `npm run test`                                                                                 | Expand Svelte, Astro, and Solid component libraries to catalog parity matching `@rivet-kit/core`                         |
| **TASK-040** | PLAN-007 |  7   | release     |   High   | `todo` | TASK-005, 023, 024, 028, 034, 039 | `npm run typecheck && npm test && npm run build`                                               | Perform final repository-wide release readiness audit, update release-please manifest, and verify packaging              |

---

## 3. Dependency Graph

```mermaid
graph TD
    TASK-001[TASK-001: Landing Honesty] --> TASK-002[TASK-002: Adapter Quarantine]
    TASK-003[TASK-003: Severity Contract] --> TASK-004[TASK-004: Core Props Cleanup]
    TASK-002 --> TASK-005[TASK-005: CI Quality Gates]
    TASK-004 --> TASK-005

    TASK-004 --> TASK-006[TASK-006: Centralize Theme Tokens]
    TASK-004 --> TASK-007[TASK-007: Centralize Glyphs]
    TASK-006 --> TASK-008[TASK-008: Split style.css]
    TASK-008 --> TASK-009[TASK-009: CSS Validator Script]

    TASK-008 --> TASK-010[TASK-010: Purge Tailwind Forms]
    TASK-008 --> TASK-011[TASK-011: Purge Tailwind Displays]
    TASK-006 --> TASK-012[TASK-012: Tokenize Vue Styles]

    TASK-010 --> TASK-013[TASK-013: Split React Data/Nav]
    TASK-011 --> TASK-013
    TASK-010 --> TASK-014[TASK-014: Split React Feedback/Media]
    TASK-011 --> TASK-014
    TASK-013 --> TASK-015[TASK-015: Eliminate any in React]
    TASK-014 --> TASK-015
    TASK-004 --> TASK-016[TASK-016: Migrate 36 Vue Components]

    TASK-001 --> TASK-017[TASK-017: Split Landing App.tsx]
    TASK-016 --> TASK-018[TASK-018: Split AppNavbar/DataTable]

    TASK-011 --> TASK-019[TASK-019: Dialog/Drawer Overlays]
    TASK-011 --> TASK-020[TASK-020: Toast Lifecycle]
    TASK-010 --> TASK-021[TASK-021: WAI-ARIA APG]

    TASK-015 --> TASK-023[TASK-023: React 100% Tests]
    TASK-016 --> TASK-024[TASK-024: Vue 100% Tests]
    TASK-004 --> TASK-025[TASK-025: Contract expectTypeOf Tests]
    TASK-023 --> TASK-026[TASK-026: Parity Suite]
    TASK-024 --> TASK-026

    TASK-019 --> TASK-028[TASK-028: Playwright E2E & Axe]
    TASK-028 --> TASK-029[TASK-029: Visual Regression]
    TASK-023 --> TASK-030[TASK-030: Stryker Mutation]

    TASK-004 --> TASK-031[TASK-031: JSDoc on 52 Props]
    TASK-006 --> TASK-032[TASK-032: Per-Package READMEs]
    TASK-017 --> TASK-034[TASK-034: Rebuild Landing Page]

    TASK-008 --> TASK-035[TASK-035: Svelte 5 Runes]
    TASK-035 --> TASK-036[TASK-036: Svelte Build/Tests]
    TASK-008 --> TASK-037[TASK-037: Astro Real Build]
    TASK-008 --> TASK-038[TASK-038: Solid tsup Build]
    TASK-036 --> TASK-039[TASK-039: Adapter Parity]
    TASK-037 --> TASK-039
    TASK-038 --> TASK-039

    TASK-023 --> TASK-040[TASK-040: Final Release Audit]
    TASK-024 --> TASK-040
    TASK-028 --> TASK-040
    TASK-034 --> TASK-040
    TASK-039 --> TASK-040
```
