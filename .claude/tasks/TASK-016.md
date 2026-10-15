---
id: TASK-016
planId: PLAN-003
title: "Migrate 36 Vue Components to Core Props"
role: vue3
status: done
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-004]
verificationCommand: "npm run typecheck --workspace=@rivet-kit/vue3"
---

# TASK-016 — Migrate 36 Vue Components to Core Props

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §0, §2.4 & §8 P3.1) found:
"36 of 57 Vue components still declare their own props locally (interface Props). Contract not shared."
This causes silent contract divergence between React and Vue (e.g. Card title/subtitle props in React vs slots only in Vue).

## Scope & Target Files

- `packages/vue3/src/components/*.vue` (the 36 SFCs declaring local interfaces)
- `packages/vue3/src/compat.ts`

## Detailed Implementation Steps

1. Identify all 36 Vue components defining local `interface Props`.
2. In each component:
   - Import the corresponding `Base*Props` from `@rivet-kit/core`.
   - Define Vue `Props` interface extending the core base props:
     ```ts
     import type { BaseCardProps } from "@rivet-kit/core";
     export interface CardProps extends BaseCardProps {
       // Only Vue-specific extensions (e.g. slots or custom v-model)
     }
     ```
   - Reconcile props vs slots: In `Card.vue`, support both props (`title`, `subtitle`, `header`, `footer`) AND slot fallbacks so consumers can use either pattern interchangeability.
   - For components using `v-model` (Select, Slider, Rating, ToggleSwitch), ensure `modelValue` and `update:modelValue` contracts are typed cleanly alongside core event signatures.
3. Eliminate the single `any` and `eslint-disable` in Vue.
4. Run Vue typecheck.

## Verification Command

```bash
npm run typecheck --workspace=@rivet-kit/vue3
```

## Definition of Done

- All 57 Vue components import their base props from `@rivet-kit/core`.
- Zero local rogue prop definitions.
- Full type safety verified via `vue-tsc`.
