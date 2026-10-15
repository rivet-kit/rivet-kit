---
id: TASK-034
planId: PLAN-006
title: "Rebuild Landing Page on Verified Rivet Kit Components"
role: landing
status: todo
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-006, TASK-008, TASK-010, TASK-011, TASK-017]
verificationCommand: "npm run build --workspace=@rivet-kit/landing"
---

# TASK-034 — Rebuild Landing Page on Verified Rivet Kit Components

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §2.7 & §8 P5.4) found:
"The page relies on its own hand-rolled utility CSS (index.css, 702 LOC) to patch over missing component styles. That masks library defects instead of exposing them."
Now that `@rivet-kit/core` styles and React/Vue components are fixed, the landing page must be rebuilt cleanly to showcase real library components without utility CSS workarounds.

## Scope & Target Files

- `apps/landing/src/index.css`
- `apps/landing/src/App.tsx`
- `apps/landing/src/sections/`

## Detailed Implementation Steps

1. In `apps/landing/src/index.css`:
   - Delete the 702 LOC hand-rolled utility overrides patching missing button, badge, dialog, and card classes.
   - Retain only landing-specific page layout styles (e.g. hero background mesh gradient, footer layout).
2. In the landing sections (`HeroSection`, `ComparisonSection`, `IconBrowserSection`, `PlaygroundSection`, `CatalogSection`):
   - Import and use `@rivet-kit/react` components directly (`Button`, `Card`, `Badge`, `DataTable`, `Dialog`, `Toast`, `Tabs`, `HfIcon`).
   - Import `@rivet-kit/core/theme.css` and `@rivet-kit/core/style.css`.
3. In `PlaygroundSection`:
   - Replace the fake "Simulating..." text with a real live interactive sandbox.
   - Allow user to toggle between React and Vue interactive previews or live code generation.
4. Verify landing page renders with pixel-perfect aesthetic excellence, full responsiveness, and zero console errors.

## Verification Command

```bash
npm run build --workspace=@rivet-kit/landing
```

## Definition of Done

- 702 LOC utility patch stylesheet in `index.css` is removed.
- Landing page dogfoods the real, unmodified Rivet Kit components cleanly.
