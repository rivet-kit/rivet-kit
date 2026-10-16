---
id: TASK-051
planId: PLAN-009
title: "Full Quality Verification (Build, Tests, Parity, Lint, Typecheck, Mutation & Playwright)"
role: qa/release
status: done
createdAt: 2026-10-16T11:45:00Z
completedAt: 2026-10-16T12:15:00Z
deps: [TASK-046, TASK-047, TASK-048, TASK-049, TASK-050]
verificationCommand: "npm run format:check && npm run lint && npm run typecheck && npm test && npm run test:parity && npm run build"
---

## Objective

Execute 100% verification across all packages and tools:

1. Rebuild all workspaces (`@rivet-kit/core`, `@rivet-kit/react`, `@rivet-kit/vue3`, etc.).
2. Verify format check (`oxfmt --check`), linting (`oxlint` + `check-css-classes.mjs`), and TypeScript checking (`tsc --noEmit`).
3. Verify 100% passing Vitest test suites and cross-framework parity tests.
4. Verify Stryker mutation tests and Playwright accessibility / browser tests.
5. Verify dev server and browser rendering of the landing page in dark and light modes.
