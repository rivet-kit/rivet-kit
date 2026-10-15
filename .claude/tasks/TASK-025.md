---
id: TASK-025
planId: PLAN-005
title: "Core Contract Type Tests (expectTypeOf) & Theme Token Tests"
role: core/qa
status: done
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-003, TASK-004, TASK-006]
verificationCommand: "npm test --workspace=@rivet-kit/core"
---

# TASK-025 — Core Contract Type Tests (expectTypeOf) & Theme Token Tests

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §1, §5 & §8 P4.3) found:
"Core: only iconRegistry is tested. Theme tokens and type contracts have no tests (no expectTypeOf contract tests)."
Contract drift occurs because no automated test enforces that props cannot be widened or that theme tokens exist.

## Scope & Target Files

- `packages/core/src/__tests__/contracts.test-d.ts` (new)
- `packages/core/src/__tests__/themeTokens.test.ts` (new)
- `packages/core/vitest.config.ts`

## Detailed Implementation Steps

1. In Vitest, enable typecheck testing (`typecheck: { enabled: true }`).
2. Create `packages/core/src/__tests__/contracts.test-d.ts`:
   - Use Vitest's `expectTypeOf`:
     - Assert `ComponentSeverity` matches exact union: `'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'danger' | 'contrast'`.
     - Assert `BaseBadgeProps['severity']` cannot accept arbitrary strings (no `| string`).
     - Assert `BaseButtonProps['size']` accepts `'sm' | 'md' | 'lg'` and rejects `'small' | 'large'`.
     - Assert `BaseCardProps['subtitle']` is typed `string | undefined`.
     - Assert `BaseHfIconProps['token']` strictly accepts valid `IconToken` keys.
3. Create `packages/core/src/__tests__/themeTokens.test.ts`:
   - Parse `packages/core/src/theme.css` and verify all required design token CSS variables are defined in both `:root` and `[data-theme='dark']`.
4. Run core test suite.

## Verification Command

```bash
npm test --workspace=@rivet-kit/core
```

## Definition of Done

- Core contract types and theme tokens are verified via automated Vitest type and runtime tests.
