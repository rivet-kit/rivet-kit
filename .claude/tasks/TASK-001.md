---
id: TASK-001
planId: PLAN-001
title: "Audit Corrections & Landing Page Honesty Fixes"
role: frontend
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T08:57:00Z
deps: []
verificationCommand: "npm run build --workspace=@rivet-kit/landing"
---

# TASK-001 — Audit Corrections & Landing Page Honesty Fixes

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §0 & §2.7) found that the landing page (`apps/landing/src/App.tsx`) makes false statements about the readiness of the kit:

- It claims "5 framework adapters ready" when Astro, Svelte, and Solid are uncompiled stubs.
- It displays a hardcoded "277 / 277" test counter.
- The framework switcher renders React only and displays "Simulating...".
- About 9 cells in the catalog matrix are marked "Ready" when the components do not exist or have 0 styles.

## Scope & Target Files

- `apps/landing/src/App.tsx`
- `apps/landing/src/` (catalog data or component lists)

## Detailed Implementation Steps

1. In the hero & stats sections, replace "5 framework adapters ready" with honest stats: "2 production adapters (Vue 3, React) · 3 experimental previews (Svelte, Astro, Solid)".
2. Replace the hard-coded "277 / 277" test statistic with measured live test numbers or honest status: "277+ automated tests".
3. Remove "Simulating..." text from the framework preview component. Clearly indicate that Vue 3 and React are fully functional interactive previews, while Astro/Svelte/Solid code previews are syntactical examples.
4. Update the component catalog table status badges:
   - Change "Ready" to "Preview" or "In Progress" for components in Astro, Svelte, and Solid that are not yet compiled or tested.
   - For React components currently lacking CSS (Dialog, Toast, Badge, Chip, Avatar, Rating, StatsCard), mark them as "Styling In Progress".
5. Run the landing build to verify no broken JSX or imports.

## Verification Command

```bash
npm run build --workspace=@rivet-kit/landing
```

## Definition of Done

- Landing page contains no inaccurate "Ready" badges or simulated claims.
- Build passes cleanly with zero errors.
