---
id: TASK-023
planId: PLAN-005
title: "React Unit Test Expansion to 100% Statement/Branch Coverage"
role: react/qa
status: done
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-010, TASK-011, TASK-013, TASK-014, TASK-015]
verificationCommand: "npm run test:coverage --workspace=@rivet-kit/react"
---

# TASK-023 — React Unit Test Expansion to 100% Statement/Branch Coverage

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §1, §5 & §8 P4.1) documented a major testing shortfall in React:

- Only 1 test file exists (`components.test.tsx`, 20 smoke tests).
- Statement coverage is 58.2%, branch coverage is 48.0%.
- Critical components are virtually untested: `AppNavbar` 5%, `MultiSelect` 6%, `InputNumber` 10%, `AppFooter` 12.5%, `Image/Carousel` 13%, `Password` 33%, `RadioButton` 33%, `Slider` 33%, `HfIcon` 34%. Branch coverage is 0% on 10 files.

## Scope & Target Files

- `packages/react/src/__tests__/` (decompose and expand into dedicated test files)
  - `Button.test.tsx`, `InputText.test.tsx`, `Checkbox.test.tsx`, `Select.test.tsx`, `MultiSelect.test.tsx`, `Card.test.tsx`, `Dialog.test.tsx`, `Drawer.test.tsx`, `Toast.test.tsx`, `DataTable.test.tsx`, `AppNavbar.test.tsx`, `AppFooter.test.tsx`, etc.
- `packages/react/vitest.config.ts`

## Detailed Implementation Steps

1. Install/verify `@testing-library/react` and `@testing-library/user-event`.
2. Split `components.test.tsx` into modular test files under `packages/react/src/__tests__/components/`.
3. Write thorough behavioral and interactive tests for every component:
   - Form inputs: user typing, change events, disabled states, error states, keyboard interaction.
   - Overlays (Dialog, Drawer, Toast): mounting, closing, focus trap, Escape key, timer dismissal.
   - Complex displays (DataTable, Accordion, Tabs, Menu): sorting, filtering, row selection, tab switching.
   - Navigation (AppNavbar, AppFooter, Breadcrumb, Steps, Timeline): mobile menu toggle, brand slot, items.
4. Close all 0% branch coverage files.
5. In `vitest.config.ts`, set coverage thresholds:
   ```ts
   coverage: {
     thresholds: {
       statements: 95,
       branches: 90,
       functions: 95,
       lines: 95
     }
   }
   ```

## Verification Command

```bash
npm run test:coverage --workspace=@rivet-kit/react
```

## Definition of Done

- React test coverage reaches $\ge 95\%$ statement and branch coverage.
- All 40+ React components have dedicated, passing unit test files.
