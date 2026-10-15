---
id: TASK-011
planId: PLAN-002
title: "Remove Tailwind Utilities from React Components — Phase B: Displays & Overlays"
role: react
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T11:27:00Z
deps: [TASK-008, TASK-009]
verificationCommand: "npm test --workspace=@rivet-kit/react"
---

# TASK-011 — Remove Tailwind Utilities from React Components — Phase B: Displays & Overlays

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §2.1 & §8 P2.3) found that React display and overlay components use unbundled Tailwind utilities, while missing core class styling completely. Dialog has no backdrop positioning, Toast has no stacking container, and Card/Avatar/Badge/Rating render as raw unstyled elements.

## Scope & Target Files

- `packages/react/src/components/Card.tsx`
- `packages/react/src/components/Badge.tsx`
- `packages/react/src/components/Tag.tsx`
- `packages/react/src/components/Chip.tsx`
- `packages/react/src/components/Avatar.tsx`
- `packages/react/src/components/Dialog.tsx`
- `packages/react/src/components/Drawer.tsx`
- `packages/react/src/components/Toast.tsx`
- `packages/react/src/components/StatsCard.tsx`
- `packages/react/src/components/Rating.tsx`

## Detailed Implementation Steps

1. In `Dialog.tsx`:
   - Replace Tailwind classes with `hf-dialog__mask`, `hf-dialog__container`, `hf-dialog__header`, `hf-dialog__content`, `hf-dialog__footer`, `hf-dialog__close`.
   - Wire core overlay styles so Dialog centers properly with dimmed backdrop.
2. In `Toast.tsx`:
   - Replace Tailwind classes with `hf-toast-container`, `hf-toast`, `hf-toast--${severity}`, `hf-toast__icon`, `hf-toast__content`, `hf-toast__summary`, `hf-toast__detail`, `hf-toast__close`.
3. In `Card.tsx`, `Badge.tsx`, `Tag.tsx`, `Chip.tsx`, `Avatar.tsx`, `StatsCard.tsx`, `Rating.tsx`:
   - Replace Tailwind utility classes with `hf-card`, `hf-badge`, `hf-tag`, `hf-chip`, `hf-avatar`, `hf-stats-card`, `hf-rating`.
4. Run `node scripts/check-css-classes.mjs` to ensure 100% of classes exist in `@rivet-kit/core`.

## Verification Command

```bash
npm test --workspace=@rivet-kit/react
```

## Definition of Done

- All Tailwind utility classes purged from React display and overlay components.
- Dialog and Toast render with full positional and theme token styling.
