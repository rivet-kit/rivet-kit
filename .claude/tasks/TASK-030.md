---
id: TASK-030
planId: PLAN-005
title: "Stryker Mutation Testing Setup & Quality Thresholds"
role: mutation
status: todo
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-023, TASK-024, TASK-025]
verificationCommand: "npx stryker run"
---

# TASK-030 — Stryker Mutation Testing Setup & Quality Thresholds

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §1, §5 & §8 P4.7) noted:
"Mutation: no Stryker (or equivalent) anywhere. Target: accept >= 90% mutation score with documented exclusions."
Mutation testing modifies code logic (flipping booleans, removing statements) to ensure that the test suites fail when code breaks, rather than just asserting line execution.

## Scope & Target Files

- `stryker.config.json` (new)
- `package.json`

## Detailed Implementation Steps

1. Install `@stryker-mutator/core` and `@stryker-mutator/vitest-runner`.
2. Create `stryker.config.json`:
   - Mutate: `packages/{core,react,vue3}/src/**/*.{ts,tsx,vue}`.
   - Ignore: types, test files, index exports, pure style declarations.
   - Set test runner to `vitest`.
   - Set thresholds:
     ```json
     "thresholds": {
       "high": 90,
       "low": 80,
       "break": 85
     }
     ```
   - Document pragmatic exclusions (e.g. logging statements, fallback display string interpolations).
3. Add script `"test:mutation": "stryker run"` to root `package.json`.
4. Run mutation suite on core logic to verify mutants are killed.

## Verification Command

```bash
npx stryker run
```

## Definition of Done

- Stryker mutation testing configured and operational with $\ge 90\%$ mutation score on tested component logic.
