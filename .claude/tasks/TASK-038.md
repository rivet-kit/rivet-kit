---
id: TASK-038
planId: PLAN-007
title: "Solid Adapter Build & Vitest Suite"
role: solid
status: done
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-004, TASK-007, TASK-008]
verificationCommand: "npm run build --workspace=@rivet-kit/solid && npm test --workspace=@rivet-kit/solid"
---

# TASK-038 — Solid Adapter Build & Vitest Suite

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §2.6 & §8 P6.3) revealed:
"Solid's [key: string]: unknown index signature swallows typos. No build step, no dist. package.json points main at .ts source, so the packages are not consumable from npm. 0 tests."

## Scope & Target Files

- `packages/solid/package.json`
- `packages/solid/tsconfig.json`
- `packages/solid/src/components/*.tsx`
- `packages/solid/src/index.ts`
- `packages/solid/vitest.config.ts` (new)
- `packages/solid/src/__tests__/` (new)

## Detailed Implementation Steps

1. In `packages/solid`:
   - Install `solid-js`, `tsup`, `vitest`, `vite-plugin-solid`, and `@solidjs/testing-library`.
   - In `package.json`, configure build script `"build": "tsup src/index.ts --format esm,cjs --dts"` with solid preset.
   - Configure `"main": "./dist/index.cjs"`, `"module": "./dist/index.js"`, `"types": "./dist/index.d.ts"`.
2. In Solid components:
   - Remove loose `[key: string]: unknown` index signatures.
   - Enforce explicit `ComponentProps` extending `@rivet-kit/core` base interfaces.
   - Replace nonexistent classes with core CSS classes.
3. Configure `vitest.config.ts` with `vite-plugin-solid` and `jsdom`.
4. Create test suite under `src/__tests__/components.test.tsx`:
   - Test Button, Card, Badge, InputText, Dialog.
5. Run build and tests.

## Verification Command

```bash
npm run build --workspace=@rivet-kit/solid && npm test --workspace=@rivet-kit/solid
```

## Definition of Done

- Solid package compiles to `dist/` with ESM, CJS, and TypeScript definitions.
- Strict typing enforced without loose index signatures; Vitest suite passes.
