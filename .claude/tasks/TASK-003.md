---
id: TASK-003
planId: PLAN-001
title: "Unified Color Contract (severity over variant)"
role: core
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T09:04:00Z
deps: []
verificationCommand: "npm run typecheck --workspace=@rivet-kit/core"
---

# TASK-003 — Unified Color Contract (severity over variant)

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §2.2 & §8 P1.3) found conflicting color naming schemes across `@rivet-kit/core`:

- Core defines both `variant` (`primary|secondary|success|danger|ghost|link`) and `severity` (`primary|secondary|success|info|warn|danger|contrast`) with overlapping but different values.
- Badge uses `"warn"` while Button uses `"warning"`.
- This causes confusion in CSS class naming (`hf-btn--warning` vs `hf-badge--warn`).

## Scope & Target Files

- `packages/core/src/types/` (or wherever global theme/color types reside)
- `packages/core/src/components/button.types.ts`
- `packages/core/src/components/badge.types.ts`
- `packages/core/src/components/message.types.ts`
- `packages/core/src/components/tag.types.ts`

## Detailed Implementation Steps

1. In `@rivet-kit/core`, establish the canonical `ComponentSeverity` type:
   ```ts
   export type ComponentSeverity =
     | "primary"
     | "secondary"
     | "success"
     | "info"
     | "warn"
     | "danger"
     | "contrast";
   ```
2. For button visual styles (fill vs outline vs ghost), standardize `variant` strictly as display style:
   ```ts
   export type ButtonVariant = "solid" | "outlined" | "ghost" | "link";
   ```
3. Update `BaseButtonProps`:
   - Change `severity?: ComponentSeverity`
   - Mark legacy color variants as deprecated or normalize through helper.
   - Standardize `warn` across Button, Badge, Tag, Message, and Toast.
4. Update `BaseBadgeProps`:
   - Standardize `severity?: ComponentSeverity`.
5. Run workspace typecheck to ensure core compiles cleanly.

## Verification Command

```bash
npm run typecheck --workspace=@rivet-kit/core
```

## Definition of Done

- Single unified color vocabulary (`ComponentSeverity`) defined in `@rivet-kit/core`.
- Conflicting color meanings in `variant` separated into display style (`solid|outlined|ghost|link`).
