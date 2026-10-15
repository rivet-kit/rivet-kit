---
id: TASK-028
planId: PLAN-005
title: "Playwright E2E & Axe Accessibility Suite"
role: e2e/a11y
status: todo
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-019, TASK-020, TASK-021, TASK-027]
verificationCommand: "npx playwright test --project=a11y"
---

# TASK-028 — Playwright E2E & Axe Accessibility Suite

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §1, §5 & §8 P4.5) highlighted:
"Accessibility (axe): none. E2E: no Playwright or Cypress at all."
Components must be validated in a real browser for accessibility (WCAG 2.1 AA) and interactive keyboard workflows.

## Scope & Target Files

- `playwright.config.ts` (new)
- `e2e/a11y.spec.ts` (new)
- `package.json`

## Detailed Implementation Steps

1. Install `@playwright/test` and `@axe-core/playwright`.
2. Configure `playwright.config.ts`:
   - Setup webServer to start `apps/test-harness` at `http://localhost:5180`.
   - Setup projects: `chromium`, `firefox`, `webkit`.
3. In `e2e/a11y.spec.ts`:
   - Navigate to each fixture page (`/fixtures/buttons`, `/fixtures/forms`, `/fixtures/overlays`, `/fixtures/complex`).
   - Run axe scan:
     ```ts
     const accessibilityScanResults = await new AxeBuilder({ page })
       .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
       .analyze();
     expect(accessibilityScanResults.violations).toEqual([]);
     ```
   - Toggle dark mode and repeat axe scan to ensure color contrast passes in both themes.
4. Add E2E script to `package.json`: `"test:e2e": "playwright test"`.

## Verification Command

```bash
npx playwright test --project=a11y
```

## Definition of Done

- Playwright executes in real browser against test harness.
- Zero axe-core accessibility violations on all component states.
