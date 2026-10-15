---
id: PLAN-006
title: "Package Documentation, JSDoc & Landing Page Rebuild"
goal: "Provide complete documentation meeting Definition of Done: add comprehensive JSDoc/TSDoc to all 52 core type files, create dedicated README files for all packages, establish an interactive documentation site, and rebuild the landing page directly on verified Rivet Kit components without utility CSS workarounds."
status: completed
createdAt: 2026-10-15T08:30:00Z
---

# PLAN-006 — Package Documentation, JSDoc & Landing Page Rebuild

## Background & Audit Findings Addressed

The [Quality Audit (2026-10-15)](file:///Users/rex-fab-alt/Documents/private/rivet-kit/docs/rivet_kit_quality_audit.md) highlighted missing developer documentation:

1. **No package READMEs:** None of the 6 packages (`core`, `react`, `vue3`, `astro`, `svelte`, `solid`) have a `README.md`. As a result, npm and GitHub Packages display empty pages.
2. **Missing JSDoc annotations:** 52 out of 53 core `*.types.ts` files lack JSDoc descriptions. IDE hover hints and autocomplete provide zero documentation for component props.
3. **No dedicated documentation site:** No Storybook, Histoire, or live documentation site exists.
4. **Landing page masks component defects:** The landing page relies on 702 LOC of custom utility CSS (`index.css`) to patch over missing component styles instead of utilizing the library's design system.

## Task Map

| Task                                                                                        | Wave | Domain    | Priority | Verification Command                            | Description                                                                                                                                                              |
| :------------------------------------------------------------------------------------------ | :--: | :-------- | :------: | :---------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [TASK-031](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-031.md) |  6   | core/docs |   High   | `npm run typecheck --workspace=@rivet-kit/core` | Add comprehensive TSDoc/JSDoc comments to all 52 core `*.types.ts` files with prop descriptions, `@default` values, and `@example` snippets                              |
| [TASK-032](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-032.md) |  6   | docs      |   High   | `npm run format:check`                          | Create comprehensive `README.md` for all 6 packages (Installation, CSS imports, minimal usage examples, API reference, license) and align root `README.md`               |
| [TASK-033](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-033.md) |  6   | docs-site |  Medium  | `npm run build --workspace=@rivet-kit/docs`     | Build lightweight interactive documentation site with live code playground and copyable prop tables for React and Vue components                                         |
| [TASK-034](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-034.md) |  6   | landing   |   High   | `npm run build --workspace=@rivet-kit/landing`  | Rebuild landing page directly using verified Rivet Kit React and Vue components, removing the 702-LOC custom patch stylesheet and enabling authentic framework switching |

## Implementation Waves

- **Wave 1 — In-Code Documentation (`TASK-031`)**: Annotate all core type contracts with JSDoc so all adapters inherit IDE tooltips.
- **Wave 2 — Package Readmes & Metadata (`TASK-032`)**: Write production-ready READMEs for npm publication.
- **Wave 3 — Live Documentation & Landing Rebuild (`TASK-033`, `TASK-034`)**: Deliver interactive docs site and rebuild the landing page cleanly.

## Acceptance Criteria

- All core props display helpful documentation and default values on IDE hover.
- Each published package contains a dedicated `README.md` with clear installation and usage examples.
- Landing page renders without custom styling hacks in `index.css`, demonstrating authentic Rivet Kit design system.
