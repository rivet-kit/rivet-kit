---
id: PLAN-005
title: "Testing to Definition of Done & Quality Gates"
goal: "Bring test coverage to 100% Definition of Done: expand React unit coverage from 58% to 100%, close Vue 3 branch coverage gaps, introduce core type contract tests, build a shared cross-framework DOM parity suite, set up Playwright E2E with axe-core a11y testing, and establish Stryker mutation testing."
status: completed
createdAt: 2026-10-15T08:30:00Z
---

# PLAN-005 — Testing to Definition of Done & Quality Gates

## Background & Audit Findings Addressed

The [Quality Audit (2026-10-15)](file:///Users/rex-fab-alt/Documents/private/rivet-kit/docs/rivet_kit_quality_audit.md) revealed critical test deficits across the repository:

1. **React unit coverage gap:** Only 1 test file exists (20 smoke tests). Statement coverage is 58.2%, branch coverage is 48.0%. 10 files have 0% branch coverage; MultiSelect is 6%, InputNumber 10%, AppNavbar 5%.
2. **Vue coverage threshold failure:** Configured 100% threshold fails (93.7% stmt / 83.1% branch). CI runs `test` instead of `test:coverage`, masking failures.
3. **Core untested:** Only `iconRegistry` has tests. Theme tokens, CSS mappings, and contract type structures have zero tests.
4. **No cross-framework parity tests:** Nothing verifies that React and Vue components render matching DOM output and ARIA attributes for identical props.
5. **No E2E, a11y, or visual regression:** Zero Playwright or Cypress tests, zero automated axe-core accessibility checks, zero screenshot comparisons.
6. **No mutation testing:** No Stryker configuration exists.

## Task Map

| Task                                                                                        | Wave | Domain    | Priority | Verification Command                                 | Description                                                                                                                                       |
| :------------------------------------------------------------------------------------------ | :--: | :-------- | :------: | :--------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------ |
| [TASK-023](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-023.md) |  5   | react/qa  |   High   | `npm run test:coverage --workspace=@rivet-kit/react` | Expand React unit test suite to 100% statement, branch, function, and line coverage using Testing Library and @testing-library/user-event         |
| [TASK-024](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-024.md) |  5   | vue3/qa   |   High   | `npm run test:coverage --workspace=@rivet-kit/vue3`  | Close remaining Vue 3 coverage gaps (6% stmt, 17% branch) to 100% and enforce Vitest coverage thresholds                                          |
| [TASK-025](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-025.md) |  5   | core/qa   |   High   | `npm test --workspace=@rivet-kit/core`               | Add core contract type tests (`expectTypeOf`) and theme token / CSS variable tests                                                                |
| [TASK-026](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-026.md) |  5   | parity/qa |   High   | `npm run test:parity`                                | Build shared cross-framework parity test suite asserting equivalent DOM element hierarchy, class names, and ARIA attributes between React and Vue |
| [TASK-027](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-027.md) |  5   | harness   |   High   | `npm run build --workspace=@rivet-kit/test-harness`  | Create dedicated component test fixture & showcase app (`apps/test-harness`) for automated E2E & visual testing                                   |
| [TASK-028](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-028.md) |  5   | e2e/a11y  |   High   | `npx playwright test --project=a11y`                 | Implement Playwright E2E tests integrated with `@axe-core/playwright` asserting 0 WCAG 2.1 AA violations on all components                        |
| [TASK-029](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-029.md) |  5   | visual/qa |  Medium  | `npx playwright test --project=visual`               | Implement automated visual regression tests comparing light and dark theme screenshots across viewports                                           |
| [TASK-030](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-030.md) |  5   | mutation  |  Medium  | `npx stryker run`                                    | Configure Stryker mutation testing for core, react, and vue3 packages targeting $\ge 90\%$ mutation score with documented mutator exclusions      |

## Implementation Waves

- **Wave 1 — Unit & Contract Coverage Gate (`TASK-023`, `TASK-024`, `TASK-025`)**: Reach 100% unit coverage across React, Vue, and Core contracts.
- **Wave 2 — Parity & Test Fixture (`TASK-026`, `TASK-027`)**: Build shared parity suite and isolated component fixture.
- **Wave 3 — E2E, Accessibility & Visual Regression (`TASK-028`, `TASK-029`)**: Run automated axe-core and screenshot regression suites.
- **Wave 4 — Mutation Testing Hardening (`TASK-030`)**: Verify resilience of test suites via Stryker mutation scoring.

## Acceptance Criteria

- React and Vue package coverage reports show $\ge 98\%$ statement, branch, and function coverage with 100% threshold enforcement.
- Cross-framework parity suite confirms identical DOM elements and ARIA roles for React and Vue components.
- Zero axe-core accessibility violations (WCAG 2.1 Level AA) across all components in `apps/test-harness`.
- Stryker mutation score $\ge 90\%$ on tested core and adapter logic.
