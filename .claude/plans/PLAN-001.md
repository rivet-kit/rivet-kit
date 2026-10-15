---
id: PLAN-001
title: "Foundation, Landing Honesty & Core Contract Unification"
goal: "Establish repository ground truth: correct all false claims on the landing page, decouple experimental adapters, clean up the core contract (severity vs variant, remove loose widenings and duplicate aliases), and install automated CI quality gates."
status: completed
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T09:07:00Z
---

# PLAN-001 — Foundation, Landing Honesty & Core Contract Unification

## Background & Audit Findings Addressed

The [Quality Audit (2026-10-15)](file:///Users/rex-fab-alt/Documents/private/rivet-kit/docs/rivet_kit_quality_audit.md) highlighted critical foundational issues that misrepresent project status and cause cross-package type drift:

1. **Misleading landing claims:** "5 framework adapters ready", "Svelte 5 runes", "Interactive switcher", and "277 / 277 tests" are untrue.
2. **Adapter unreadiness:** Astro, Svelte, and Solid are uncompiled shells with 0 tests; `astro` and `svelte` are not even installed.
3. **Core contract drift:** Core defines both `variant` and `severity` with conflicting vocabularies; unions are widened with `| string` (disabling type safety); size aliases (`sm` and `small`) and card props (`subTitle` and `subtitle`) are duplicated.
4. **CI gate deficiencies:** No coverage threshold enforcement or strict typechecking across all packages.

## Task Map

| Task                                                                                        | Wave | Domain  | Priority | Verification Command                                        | Description                                                                                                                                 |
| :------------------------------------------------------------------------------------------ | :--: | :------ | :------: | :---------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------ |
| [TASK-001](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-001.md) |  1   | landing |   High   | `npm run build --workspace=@rivet-kit/landing`              | Correct false landing page claims, remove "Simulating...", replace hard-coded test counters                                                 |
| [TASK-002](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-002.md) |  1   | release |   High   | `npm run format:check && npm run lint`                      | Formally quarantine Astro/Svelte/Solid as experimental and decouple from main release pipeline                                              |
| [TASK-003](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-003.md) |  1   | core    |   High   | `npm run typecheck --workspace=@rivet-kit/core`             | Standardize on unified `severity` vocabulary (`primary\|secondary\|success\|info\|warn\|danger\|contrast`) and deprecate `variant` aliases  |
| [TASK-004](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-004.md) |  1   | core    |   High   | `npm run typecheck --workspace=@rivet-kit/core`             | Eliminate `\| string` union widenings, duplicate size aliases (`sm\|small`), `subTitle` duplicate, and strongly type `token` as `IconToken` |
| [TASK-005](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-005.md) |  1   | ci/qa   |   High   | `npm run lint && npm run format:check && npm run typecheck` | Configure CI quality gates enforcing coverage thresholds, oxlint, oxfmt, and strict typecheck                                               |

## Implementation Waves

- **Wave 1 — Honesty & Quarantine (`TASK-001`, `TASK-002`)**: Align all public claims and package definitions with reality before any code refactoring.
- **Wave 2 — Contract Unification (`TASK-003`, `TASK-004`)**: Settle the core TypeScript contracts as the single source of truth for all components.
- **Wave 3 — Enforcement Gate (`TASK-005`)**: Lock in automated CI gates so no future regression or stub passes unnoticed.

## Acceptance Criteria

- Landing catalog displays honest statuses ("Ready" only for verified Vue/React components; "Experimental" or "Preview" for others).
- `BaseButtonProps`, `BaseBadgeProps`, and core interfaces share single cohesive `severity` and `size` types.
- No `| string` bypasses in core prop contracts.
- CI gate verifies typecheck and linting on Node 24 with 0 errors and 0 warnings.
