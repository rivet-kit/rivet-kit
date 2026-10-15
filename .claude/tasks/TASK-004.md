---
id: TASK-004
planId: PLAN-001
title: "Core Props Cleanup: Union Narrowing & Duplicate Alias Removal"
role: core
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T09:04:00Z
deps: [TASK-003]
verificationCommand: "npm run typecheck --workspace=@rivet-kit/core"
---

# TASK-004 — Core Props Cleanup: Union Narrowing & Duplicate Alias Removal

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §2.2, §2.4, §4 & §8 P1.3) identified ambiguous contracts and TypeScript safety holes in `@rivet-kit/core`:

- `BaseBadgeProps.severity` and `size` are typed `... | string`, which collapses the union and disables IDE autocomplete and compile-time type checking.
- `ButtonSize` contains duplicate aliases (`sm|small`, `lg|large`).
- `BaseCardProps` contains both `subTitle` and `subtitle`.
- `BaseHfIconProps.token` is typed as loose `string` instead of `IconToken`.
- `IconDefinition.stroke` and `strokeWidth` are declared but unread.

## Scope & Target Files

- `packages/core/src/components/badge.types.ts`
- `packages/core/src/components/button.types.ts`
- `packages/core/src/components/card.types.ts`
- `packages/core/src/components/icon.types.ts`
- `packages/core/src/icons/`

## Detailed Implementation Steps

1. Narrow unions in `BaseBadgeProps`:
   - Remove `| string` from `severity?: ComponentSeverity`.
   - Narrow `size?: 'sm' | 'md' | 'lg'` (no `| string`).
2. Deduplicate sizes across core:
   - Standardize on `ComponentSize = 'sm' | 'md' | 'lg'` (or `'xs' | 'sm' | 'md' | 'lg' | 'xl'`).
   - Remove aliases `small` and `large` from `ButtonSize`.
3. In `BaseCardProps`:
   - Keep canonical `subtitle?: string` and mark `subTitle?: string` with `@deprecated` or remove if unused.
   - Clarify slot vs prop behavior.
4. In `icon.types.ts`:
   - Type `token` as `IconToken` (union of all valid glyph keys).
   - Ensure `stroke` and `strokeWidth` are properly supported optional props.

## Verification Command

```bash
npm run typecheck --workspace=@rivet-kit/core
```

## Definition of Done

- No union types contain loose `| string` widenings.
- All size definitions are canonical and uniform.
- `IconToken` enforces valid icon names with compile-time checking.
