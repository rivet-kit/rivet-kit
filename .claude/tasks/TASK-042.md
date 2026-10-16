---
id: TASK-042
planId: PLAN-008
title: "Internal Padding, Touch Targets & Optical Spacing Standard"
role: components/ui
status: done
createdAt: 2026-10-16T11:00:00Z
deps: [TASK-041]
verificationCommand: "node scripts/check-css-classes.mjs && npm test"
---

# TASK-042 — Internal Padding, Touch Targets & Optical Spacing Standard

## Context

Standardize touch targets (44px / 2.75rem min-height) and internal padding across form inputs, buttons, and display cards repository-wide, ensuring no label clipping or uneven margins between icons and text.

## Scope & Target Files

- `packages/core/src/styles/components/button.css`
- `packages/core/src/styles/components/input.css`
- `packages/core/src/styles/components/select.css`
- `packages/core/src/styles/components/badge.css`
- `packages/core/src/styles/components/stats-card.css`

## Implementation Steps

1. Verify button and input min-heights match `2.75rem` (44px) default with `padding: 0.65rem 0.85rem`.
2. Ensure flex gap (`gap: 0.5rem`) between icons and labels in buttons and selects.
3. Validate stats card header padding and badge horizontal padding.
4. Run CSS class checker to ensure all updated styles remain 100% compliant.

## Verification Command

```bash
node scripts/check-css-classes.mjs && npm test
```
