---
id: TASK-036
planId: PLAN-007
title: "Svelte Build Pipeline, svelte-check & Tests"
role: svelte/qa
status: todo
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-035]
verificationCommand: "npm run typecheck --workspace=@rivet-kit/svelte && npm test --workspace=@rivet-kit/svelte"
---

# TASK-036 — Svelte Build Pipeline, svelte-check & Tests

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §0, §2.6 & §8 P6.1) noted:
"Typecheck passes only because env.d.ts declares *.svelte as unknown. No .svelte file is ever type-checked. 0 tests, no test runner configured."

## Scope & Target Files

- `packages/svelte/env.d.ts`
- `packages/svelte/package.json`
- `packages/svelte/vitest.config.ts` (new)
- `packages/svelte/src/__tests__/` (new)

## Detailed Implementation Steps

1. In `packages/svelte`:
   - Install `svelte-check`, `@testing-library/svelte`, and `jsdom`.
   - Delete the fake `env.d.ts` declaration mapping `*.svelte` to `unknown`.
   - Add script `"typecheck": "svelte-check --tsconfig ./tsconfig.json"`.
2. Configure `packages/svelte/vitest.config.ts`:
   - Use `@sveltejs/vite-plugin-svelte` for Vitest.
   - Configure test environment `jsdom`.
3. Add unit test suite under `src/__tests__/components.test.ts`:
   - Test Button: label, severity class, click handling, disabled state.
   - Test Card, Badge, InputText, Dialog.
4. Run typecheck and tests.

## Verification Command

```bash
npm run typecheck --workspace=@rivet-kit/svelte && npm test --workspace=@rivet-kit/svelte'
```

## Definition of Done

- `svelte-check` performs real compiler typechecking on `.svelte` files.
- Vitest suite verifies Svelte components with passing tests.
