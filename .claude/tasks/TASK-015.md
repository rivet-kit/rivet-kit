---
id: TASK-015
planId: PLAN-003
title: "Eliminate any Types & Local Props in React Components"
role: react
status: todo
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-004, TASK-013, TASK-014]
verificationCommand: "npm run typecheck --workspace=@rivet-kit/react"
---

# TASK-015 — Eliminate any Types & Local Props in React Components

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §1, §2.5 & §8 P3.2) identified type-safety failures in React:

- React has 6 explicit `any` usages (`grep -rnE ': any\b|as any' packages/react/src`).
- `MultiSelect.tsx` is typed with `any` and has only 6% test coverage.
- Several components declare ad-hoc prop interfaces without extending `@rivet-kit/core`.

## Scope & Target Files

- `packages/react/src/components/MultiSelect.tsx`
- `packages/react/src/components/` (all files with `any` or `eslint-disable`)

## Detailed Implementation Steps

1. Run `grep -rnE ': any\b|as any|eslint-disable' packages/react/src` to identify all 6 occurrences.
2. In `MultiSelect.tsx`:
   - Replace `any` with strongly typed generic `MultiSelectProps<T>` extending `BaseMultiSelectProps<T>`.
   - Properly type option values, selected values (`T[]`), label mapping, and change callbacks (`onChange: (value: T[]) => void`).
3. Replace all remaining `any` and `as any` instances with precise TypeScript types or generics (`Record<string, unknown>`, `unknown`, or core union types).
4. Remove any `# eslint-disable` or `@ts-ignore` comments.
5. Run strict workspace typecheck.

## Verification Command

```bash
npm run typecheck --workspace=@rivet-kit/react
```

## Definition of Done

- Zero occurrences of `any`, `as any`, `@ts-ignore`, or `eslint-disable` in `packages/react/src/`.
- Typecheck passes with full compiler strictness.
