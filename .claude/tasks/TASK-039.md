---
id: TASK-039
planId: PLAN-007
title: "Full Component Catalog Parity for Experimental Adapters"
role: adapters
status: todo
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-035, TASK-037, TASK-038]
verificationCommand: "npm run test"
---

# TASK-039 — Full Component Catalog Parity for Experimental Adapters

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §0, §2.6 & §8 P6.4) found:
"Astro, Svelte and Solid each have 7 components. Only 7 of roughly 45 components each."
Once build infrastructure is verified, the component catalogs for Svelte, Astro, and Solid must be brought to full parity with `@rivet-kit/core`.

## Scope & Target Files

- `packages/svelte/src/components/`
- `packages/astro/src/components/`
- `packages/solid/src/components/`

## Detailed Implementation Steps

1. In each adapter, scaffold the missing component sets:
   - Form controls: Checkbox, ToggleSwitch, Select, MultiSelect, RadioButton, Slider, InputNumber, Password.
   - Overlays & Popups: Drawer, Toast, Tooltip.
   - Complex displays: Tabs, Accordion, DataTable, Paginator, Steps, Timeline, Menu.
   - Indicators: ProgressBar, Spinner, Skeleton, Rating, StatsCard.
2. Ensure every component implements the core base props and emits `@rivet-kit/core` CSS classes.
3. For interactive client components in Astro, use Astro client directives (`client:load`, `client:visible`) or export islands.
4. Add corresponding test files in each package.

## Verification Command

```bash
npm run test
```

## Definition of Done

- Svelte, Astro, and Solid feature complete catalogs matching React and Vue.
- All test suites pass.
