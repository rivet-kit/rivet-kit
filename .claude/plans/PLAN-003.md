---
id: PLAN-003
title: "Boss File Decomposition & Vue/React Architectural Parity"
goal: "Enforce single-responsibility and 500-line size limit by decomposing bloated boss files (landing App.tsx, AppNavbar.vue, DataTable.vue). Mirror Vue and React structures to 1 component per file, eliminate all 6 `any` types in React, and migrate 36 Vue components to `@rivet-kit/core` props."
status: completed
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T12:07:00Z
---

# PLAN-003 — Boss File Decomposition & Vue/React Architectural Parity

## Background & Audit Findings Addressed

The [Quality Audit (2026-10-15)](file:///Users/rex-fab-alt/Documents/private/rivet-kit/docs/rivet_kit_quality_audit.md) identified severe maintenance bottlenecks and structural drift:

1. **Boss files:** `apps/landing/src/App.tsx` (1,169 LOC) contains the entire site in a single component. `packages/vue3/src/components/AppNavbar.vue` (358 LOC) mixes layout, mobile menu, and locale logic. `DataTable.vue` (340 LOC) conflates sorting, filtering, and pagination.
2. **React multi-component files:** React packs multiple unrelated components into single files (`Image.tsx` contains Carousel; `Menu.tsx` contains Paginator; `Steps.tsx` contains Timeline; `DataTable.tsx` contains Column and DataView; `ProgressBar.tsx` contains Spinner and Skeleton; `Message.tsx` contains InlineMessage).
3. **Type safety holes:** React contains 6 explicit `any` casts (e.g. `MultiSelect.tsx`).
4. **Local props divergence:** 36 of 57 Vue components define local `interface Props` rather than importing and extending `@rivet-kit/core` base props.

## Task Map

| Task                                                                                        | Wave | Domain  | Priority | Verification Command                             | Description                                                                                                                                                                 |
| :------------------------------------------------------------------------------------------ | :--: | :------ | :------: | :----------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [TASK-013](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-013.md) |  3   | react   |   High   | `npm test --workspace=@rivet-kit/react`          | Decompose React multi-component files for Data & Navigation: extract Column, DataView from DataTable; Paginator from Menu; Timeline from Steps into separate files          |
| [TASK-014](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-014.md) |  3   | react   |   High   | `npm test --workspace=@rivet-kit/react`          | Decompose React multi-component files for Feedback & Media: extract Carousel from Image; Spinner, Skeleton from ProgressBar; InlineMessage from Message into separate files |
| [TASK-015](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-015.md) |  3   | react   |   High   | `npm run typecheck --workspace=@rivet-kit/react` | Eliminate all 6 `any` types in React components (MultiSelect, etc.) and ensure all components extend `@rivet-kit/core` types                                                |
| [TASK-016](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-016.md) |  3   | vue3    |   High   | `npm run typecheck --workspace=@rivet-kit/vue3`  | Migrate 36 Vue components from local `interface Props` to import and extend `Base*Props` from `@rivet-kit/core`                                                             |
| [TASK-017](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-017.md) |  3   | landing |   High   | `npm run build --workspace=@rivet-kit/landing`   | Decompose 1,169-line `App.tsx` into modular sections (HeroSection, ComparisonSection, IconBrowserSection, PlaygroundSection, CatalogSection) + separate data modules        |
| [TASK-018](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-018.md) |  3   | vue3    |   High   | `npm test --workspace=@rivet-kit/vue3`           | Decompose boss files `AppNavbar.vue` (extract NavbarMobileMenu, LocaleSelect) and `DataTable.vue` (extract table logic into reusable composables)                           |

## Implementation Waves

- **Wave 1 — React Component File Normalization (`TASK-013`, `TASK-014`, `TASK-015`)**: Achieve 1-component-per-file parity with Vue and eliminate all `any` types.
- **Wave 2 — Vue Core Props Migration (`TASK-016`)**: Reconnect all 36 rogue Vue components to the single source of truth in core.
- **Wave 3 — Large File Decomposition (`TASK-017`, `TASK-018`)**: Split landing `App.tsx`, `AppNavbar.vue`, and `DataTable.vue` below 300 LOC each.

## Acceptance Criteria

- No file in `packages/` or `apps/` exceeds 500 lines of code.
- Every React component has its own dedicated `.tsx` file mirroring Vue `.vue` files.
- Zero instances of `any` or `eslint-disable` in `packages/react/src/` or `packages/vue3/src/`.
- 100% of Vue components import and extend their respective core props interface.
