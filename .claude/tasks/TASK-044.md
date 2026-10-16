---
id: TASK-044
planId: PLAN-008
title: "Landing Page UI/UX, Dynamic Two-Way Binding & Accessibility"
role: landing/ux
status: done
createdAt: 2026-10-16T11:00:00Z
deps: [TASK-041, TASK-042, TASK-043]
verificationCommand: "npm run build --workspace=@rivet-kit/landing && npm run test:parity"
---

# TASK-044 — Landing Page UI/UX, Dynamic Two-Way Binding & Accessibility

## Context

Ensure all live playground controls (`InputText`, `Select`, `ToggleSwitch`, `Slider`, `Rating`) update the composite `Card` preview smoothly, all framework pills switch code snippets, and accessibility attributes are verified on interactive components.

## Scope & Target Files

- `apps/landing/src/sections/PlaygroundSection.tsx`
- `apps/landing/src/sections/HeroSection.tsx`
- `apps/landing/src/App.tsx`

## Implementation Steps

1. Verify live updates across all interactive inputs in `PlaygroundSection`.
2. Ensure framework switching immediately updates code snippets and toast summaries.
3. Verify keyboard accessibility and focus rings in light and dark mode.
4. Run landing build and parity test suite.

## Verification Command

```bash
npm run build --workspace=@rivet-kit/landing && npm run test:parity
```
