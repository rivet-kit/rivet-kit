---
id: TASK-027
planId: PLAN-005
title: "Interactive Component Test Harness App"
role: harness
status: todo
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-006, TASK-008, TASK-010, TASK-011]
verificationCommand: "npm run build --workspace=@rivet-kit/test-harness"
---

# TASK-027 — Interactive Component Test Harness App

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §8 P4.5) observed:
"Playwright e2e plus axe a11y on a per-component demo/test harness app for React and Vue (the landing page is not a test harness)."
Testing component behavior through the marketing landing page couples testing to marketing layout changes and hides edge-case states.

## Scope & Target Files

- `apps/test-harness/` (new workspace)
- `apps/test-harness/package.json`
- `apps/test-harness/src/App.tsx`
- `apps/test-harness/src/fixtures/`

## Detailed Implementation Steps

1. Scaffold lightweight Vite workspace `apps/test-harness`:
   - Dependencies: `@rivet-kit/core`, `@rivet-kit/react`, `@rivet-kit/vue3`.
2. Create dedicated component test fixture routes:
   - `/fixtures/buttons`: All severities, variants, sizes, loading, disabled, icons.
   - `/fixtures/forms`: Text inputs, invalid state, selects, checkboxes, switches, sliders.
   - `/fixtures/overlays`: Dialog with interactive trigger, drawer, toast trigger buttons.
   - `/fixtures/complex`: DataTable with sorting, paginator, tabs, accordion.
3. Include theme toggle button (`light` vs `dark`) adding `data-theme="dark"` on `<html>`.
4. Add workspace to root `package.json` under `"workspaces": ["packages/*", "apps/*"]`.
5. Verify build passes.

## Verification Command

```bash
npm run build --workspace=@rivet-kit/test-harness
```

## Definition of Done

- Isolated test harness workspace mounts all components in reproducible test states.
- Serves as the stable target for Playwright E2E and visual regression suites.
