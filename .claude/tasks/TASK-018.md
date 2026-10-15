---
id: TASK-018
planId: PLAN-003
title: "Decompose Boss Files AppNavbar.vue & DataTable.vue"
role: vue3
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T12:07:00Z
deps: [TASK-016]
verificationCommand: "npm test --workspace=@rivet-kit/vue3"
---

# TASK-018 — Decompose Boss Files AppNavbar.vue & DataTable.vue

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §3 & §8 P3.6) identified large Vue components that violate the 500-line budget:

- `packages/vue3/src/components/AppNavbar.vue` (358 LOC): mixes desktop layout, mobile slide-out menu, and locale selector.
- `packages/vue3/src/components/DataTable.vue` (340 LOC): conflates sorting, filtering, and pagination logic directly inside the component template.

## Scope & Target Files

- `packages/vue3/src/components/AppNavbar.vue`
- `packages/vue3/src/components/navbar/NavbarMobileMenu.vue` (new)
- `packages/vue3/src/components/navbar/LocaleSelect.vue` (new)
- `packages/vue3/src/components/DataTable.vue`
- `packages/vue3/src/composables/useSort.ts` (new)
- `packages/vue3/src/composables/useFilter.ts` (new)
- `packages/vue3/src/composables/usePagination.ts` (new)

## Detailed Implementation Steps

1. In `AppNavbar.vue`:
   - Extract mobile menu drawer logic into `NavbarMobileMenu.vue`.
   - Extract language selection dropdown into `LocaleSelect.vue`.
   - Keep `AppNavbar.vue` focused on header structure, branding, navigation links, and action slots.
2. In `DataTable.vue`:
   - Extract sorting logic into `useSort` composable (sortField, sortOrder, sortFunction).
   - Extract column filtering logic into `useFilter` composable (globalFilter, columnFilters).
   - Extract pagination math and slicing into `usePagination` composable (page, rows, totalRecords).
   - Wire the composables into `DataTable.vue`.
3. Verify that all 17 tests in `AppNavbar.test.ts` and 19 tests in `DataTable.test.ts` continue to pass without modifications.

## Verification Command

```bash
npm test --workspace=@rivet-kit/vue3
```

## Definition of Done

- Both `AppNavbar.vue` and `DataTable.vue` are under 200 LOC.
- Composable logic is modular and reusable.
