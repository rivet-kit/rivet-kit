---
id: TASK-029
planId: PLAN-005
title: "Playwright Visual Regression Testing"
role: visual/qa
status: todo
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-027, TASK-028]
verificationCommand: "npx playwright test --project=visual"
---

# TASK-029 — Playwright Visual Regression Testing

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §5 & §8 P4.6) found:
"Visual regression: none."
Visual bugs like padding collapse, broken borders, and bad dark-mode backgrounds slip into production because DOM tests only check element presence, not visual layout.

## Scope & Target Files

- `playwright.config.ts`
- `e2e/visual.spec.ts` (new)
- `e2e/snapshots/`

## Detailed Implementation Steps

1. Configure `visual` project in `playwright.config.ts` with screenshot snapshot comparison settings (`maxDiffPixelRatio: 0.01`).
2. In `e2e/visual.spec.ts`:
   - Capture golden screenshots of component fixtures across viewports:
     - Desktop (`1280x800`)
     - Mobile (`375x667`)
   - Capture light mode and dark mode variants.
   - Test interactive visual states: button hover, input focus ring, dialog open, toast banner visible.
   - Assert `expect(await page.screenshot()).toMatchSnapshot('fixture-name.png')`.
3. Add command `"test:visual": "playwright test --project=visual"` and `"test:visual:update": "playwright test --project=visual --update-snapshots"` in `package.json`.

## Verification Command

```bash
npx playwright test --project=visual
```

## Definition of Done

- Visual regression suite captures and validates pixel-accurate snapshots across light/dark modes and viewports.
