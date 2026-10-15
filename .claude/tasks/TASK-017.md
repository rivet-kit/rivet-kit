---
id: TASK-017
planId: PLAN-003
title: "Decompose Boss File apps/landing/src/App.tsx"
role: landing
status: done
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-001]
verificationCommand: "npm run build --workspace=@rivet-kit/landing"
---

# TASK-017 — Decompose Boss File apps/landing/src/App.tsx

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §3 & §8 P3.6) identified `apps/landing/src/App.tsx` as the largest boss file in the repository at 1,169 lines of code, containing the entire website, hardcoded data structures, icon lists, and state in a single component.

## Scope & Target Files

- `apps/landing/src/App.tsx`
- `apps/landing/src/sections/HeroSection.tsx` (new)
- `apps/landing/src/sections/ComparisonSection.tsx` (new)
- `apps/landing/src/sections/IconBrowserSection.tsx` (new)
- `apps/landing/src/sections/PlaygroundSection.tsx` (new)
- `apps/landing/src/sections/CatalogSection.tsx` (new)
- `apps/landing/src/data/components.ts` (new)
- `apps/landing/src/data/features.ts` (new)

## Detailed Implementation Steps

1. Extract static data from `App.tsx` into typed modules in `apps/landing/src/data/`:
   - `components.ts`: Component metadata, categories, framework availability flags.
   - `features.ts`: Hero highlights and comparison data.
2. Extract major view sections into `apps/landing/src/sections/`:
   - `HeroSection.tsx`: Title, subtitle, CTA buttons, metrics counters.
   - `ComparisonSection.tsx`: Rivet Kit vs PrimeVue / MUI / Radix comparison table.
   - `IconBrowserSection.tsx`: Searchable icon grid with copy-to-clipboard functionality.
   - `PlaygroundSection.tsx`: Interactive component sandbox with live framework toggle.
   - `CatalogSection.tsx`: Filterable DataTable of all component packages and statuses.
3. Refactor `App.tsx` into a lean layout coordinator (< 120 lines) assembling the section components.
4. Verify landing page builds and renders identically without errors.

## Verification Command

```bash
npm run build --workspace=@rivet-kit/landing
```

## Definition of Done

- `App.tsx` is reduced from 1,169 LOC to under 150 LOC.
- Each section file is under 300 LOC with clear single responsibility.
