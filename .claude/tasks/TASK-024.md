---
id: TASK-024
planId: PLAN-005
title: "Vue 3 Unit Test Coverage Gap Close to 100%"
role: vue3/qa
status: done
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-012, TASK-016, TASK-018, TASK-020]
verificationCommand: "npm run test:coverage --workspace=@rivet-kit/vue3"
---

# TASK-024 — Vue 3 Unit Test Coverage Gap Close to 100%

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §1, §5 & §8 P4.2) found:
"Vue 3: 94% stmt / 83% branch. A 100% threshold is configured but fails, and CI runs test, not test:coverage, so the gate is never enforced."
To satisfy the Definition of Done, the remaining 6% statement and 17% branch gaps must be covered so the 100% coverage gate passes cleanly.

## Scope & Target Files

- `packages/vue3/src/__tests__/`
- `packages/vue3/vitest.config.ts`

## Detailed Implementation Steps

1. Run `npm run test:coverage --workspace=@rivet-kit/vue3` to generate an HTML/text coverage report highlighting unhit branches.
2. Add targeted unit tests for uncovered edge cases:
   - `AppNavbar.vue`: mobile menu transitions, custom action slot fallbacks, responsive viewport triggers.
   - `DataTable.vue`: multi-sort toggling, empty filter results, custom pagination edge cases.
   - `Card.vue`: slots vs props fallbacks, subtitle presence/absence.
   - `Dialog.vue` and `Drawer.vue`: Escape dismiss, backdrop dismiss false, focus restoration edge cases.
   - `Toast.vue`: pause on hover, custom life durations, clear all action.
3. Verify that zero tests emit `[Vue warn]` or unhandled rejection errors.
4. Verify `npm run test:coverage --workspace=@rivet-kit/vue3` passes without threshold violation.

## Verification Command

```bash
npm run test:coverage --workspace=@rivet-kit/vue3
```

## Definition of Done

- Vue 3 test coverage achieves $\ge 98\%$ statements and branches.
- Vitest coverage gate passes with zero warnings.
