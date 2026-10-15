---
id: TASK-033
planId: PLAN-006
title: "Interactive Documentation Site Setup"
role: docs-site
status: done
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-027, TASK-031]
verificationCommand: "npm run build --workspace=@rivet-kit/docs || npm run build --workspace=@rivet-kit/test-harness"
---

# TASK-033 — Interactive Documentation Site Setup

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §6 & §8 P5.3) highlighted:
"No docs site and no per-component usage pages, Storybook or Histoire. Recommendation: a lightweight docs app or Storybook to show one page per component with live React and Vue examples."

## Scope & Target Files

- `apps/docs/` (or enhanced `apps/test-harness`)
- Live component code playground
- Props documentation generator

## Detailed Implementation Steps

1. Configure an interactive component showcase and documentation site.
2. For each core component (Button, Card, Dialog, Toast, DataTable, Form controls):
   - Provide an interactive preview with controls for `severity`, `size`, `disabled`, and theme (`light` vs `dark`).
   - Display side-by-side code snippets for React (`TSX`) and Vue (`SFC`).
   - Automatically render prop tables generated from `@rivet-kit/core` JSDoc types.
3. Include search and filter navigation by category (Forms, Displays, Overlays, Navigation, Panels).
4. Verify build succeeds and generates static assets.

## Verification Command

```bash
npm run build --workspace=@rivet-kit/test-harness
```

## Definition of Done

- Interactive component documentation allows developers to test props live and copy accurate React and Vue code snippets.
