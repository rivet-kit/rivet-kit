---
id: TASK-014
planId: PLAN-003
title: "React Multi-Component File Decomposition: Feedback & Media"
role: react
status: done
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-010, TASK-011]
verificationCommand: "npm test --workspace=@rivet-kit/react"
---

# TASK-014 — React Multi-Component File Decomposition: Feedback & Media

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §3 & §8 P3.2) noted:
"React multi-component files: `Image.tsx` -> Carousel, `ProgressBar.tsx` -> Spinner + Skeleton, `Message.tsx` -> InlineMessage. One component per file, mirroring Vue."

## Scope & Target Files

- `packages/react/src/components/Image.tsx`
- `packages/react/src/components/Carousel.tsx` (new)
- `packages/react/src/components/ProgressBar.tsx`
- `packages/react/src/components/Spinner.tsx` (new)
- `packages/react/src/components/Skeleton.tsx` (new)
- `packages/react/src/components/Message.tsx`
- `packages/react/src/components/InlineMessage.tsx` (new)
- `packages/react/src/index.ts`

## Detailed Implementation Steps

1. Extract `Carousel` from `Image.tsx` into standalone `Carousel.tsx`.
2. Extract `Spinner` and `Skeleton` from `ProgressBar.tsx` into standalone `Spinner.tsx` and `Skeleton.tsx`.
3. Extract `InlineMessage` from `Message.tsx` into standalone `InlineMessage.tsx`.
4. Ensure each new component has complete TypeScript types extending `@rivet-kit/core` base props.
5. Re-export all components in `packages/react/src/index.ts`.

## Verification Command

```bash
npm test --workspace=@rivet-kit/react
```

## Definition of Done

- `Image.tsx`, `ProgressBar.tsx`, and `Message.tsx` contain only their single namesake component.
- All extracted components are standalone and tested.
