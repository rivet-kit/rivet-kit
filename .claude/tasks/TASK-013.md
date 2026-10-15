---
id: TASK-013
planId: PLAN-003
title: "React Multi-Component File Decomposition: Data & Navigation"
role: react
status: todo
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-010, TASK-011]
verificationCommand: "npm test --workspace=@rivet-kit/react"
---

# TASK-013 — React Multi-Component File Decomposition: Data & Navigation

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §3 & §8 P3.2) noted:
"React multi-component files: `DataTable.tsx` -> Column + DataView, `Menu.tsx` -> Paginator, `Steps.tsx` -> Timeline. One component per file, mirroring Vue."

## Scope & Target Files

- `packages/react/src/components/DataTable.tsx`
- `packages/react/src/components/Column.tsx` (new)
- `packages/react/src/components/DataView.tsx` (new)
- `packages/react/src/components/Menu.tsx`
- `packages/react/src/components/Paginator.tsx` (new)
- `packages/react/src/components/Steps.tsx`
- `packages/react/src/components/Timeline.tsx` (new)
- `packages/react/src/index.ts`

## Detailed Implementation Steps

1. Extract `Column` and `DataView` from `DataTable.tsx` into standalone `Column.tsx` and `DataView.tsx` files.
2. Extract `Paginator` from `Menu.tsx` into standalone `Paginator.tsx`.
3. Extract `Timeline` from `Steps.tsx` into standalone `Timeline.tsx`.
4. Re-export all components individually in `packages/react/src/index.ts`.
5. Update tests and imports to ensure no breaking changes for external consumers.

## Verification Command

```bash
npm test --workspace=@rivet-kit/react
```

## Definition of Done

- `DataTable.tsx`, `Menu.tsx`, and `Steps.tsx` contain only their single namesake component.
- `Column`, `DataView`, `Paginator`, and `Timeline` are isolated in independent files.
