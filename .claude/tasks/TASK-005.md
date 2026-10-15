---
id: TASK-005
planId: PLAN-001
title: "CI Quality Gates & Coverage Configuration"
role: devops
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T09:07:00Z
deps: [TASK-002, TASK-004]
verificationCommand: "npm run lint && npm run format:check && npm run typecheck"
---

# TASK-005 — CI Quality Gates & Coverage Configuration

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §1, §7 & §8 P1.4) found that CI gates are missing or unenforced:

- Vue has 100% threshold configured in Vitest, but CI only runs `npm test` (without `--coverage`), so failures are hidden.
- CI does not enforce zero warnings on oxlint or formatting with oxfmt.
- Node version mismatch: Node 24 is specified in `.nvmrc` and `engines`, but runners may invoke older runtimes.

## Scope & Target Files

- `.github/workflows/ci.yml` (create or update)
- `package.json`
- `packages/vue3/vitest.config.ts`
- `packages/react/vitest.config.ts`
- `packages/core/vitest.config.ts`

## Detailed Implementation Steps

1. In root `package.json`:
   - Add script `"test:ci": "npm run --workspaces --if-present test:coverage"`.
   - Ensure `typecheck` checks all active workspaces.
2. Ensure GitHub Actions workflow (`.github/workflows/ci.yml`) executes the following matrix steps on Node 24:
   - `npm run format:check`
   - `npm run lint` (`oxlint --max-warnings 0`)
   - `npm run typecheck`
   - `npm run test:ci`
3. Configure Vitest coverage reporters to emit summary tables and fail when thresholds drop.

## Verification Command

```bash
npm run lint && npm run format:check && npm run typecheck
```

## Definition of Done

- CI workflow enforces lint, format, typecheck, and coverage gates.
- Commands run cleanly on Node 24 with 0 errors and 0 warnings.
