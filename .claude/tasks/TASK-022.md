---
id: TASK-022
planId: PLAN-004
title: "Breakpoints & Responsive Composable Parity"
role: frontend
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T12:27:00Z
deps: [TASK-004]
verificationCommand: "npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3"
---

# TASK-022 — Breakpoints & Responsive Composable Parity

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §4 & §5) observed:
"React lacks composables like useAppBreakpoints (exists but 7% covered)."
Vue has `useAppBreakpoints` tested at 100%, but the React hook is incomplete and untested.

## Scope & Target Files

- `packages/react/src/hooks/useAppBreakpoints.ts`
- `packages/react/src/__tests__/hooks/useAppBreakpoints.test.ts`
- `packages/vue3/src/composables/useAppBreakpoints.ts`
- `packages/vue3/src/__tests__/composables/useAppBreakpoints.test.ts`

## Detailed Implementation Steps

1. Review Vue's `useAppBreakpoints.ts` implementation (standard breakpoints: `xs: 480px`, `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`).
2. Align React `useAppBreakpoints.ts` to expose the exact same contract:
   - `isMobile`, `isTablet`, `isDesktop`
   - `activeBreakpoint`
   - `greaterOrEqual(bp)`, `smallerOrEqual(bp)`
   - Window resize listeners with clean event listener cleanup on unmount.
3. Write comprehensive unit tests in React (`useAppBreakpoints.test.ts`) covering all breakpoint thresholds and resize events with mocked `window.innerWidth`.
4. Verify both packages pass with 100% test coverage on breakpoint utilities.

## Verification Command

```bash
npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3
```

## Definition of Done

- React `useAppBreakpoints` and Vue `useAppBreakpoints` share identical API contracts.
- React hook has 100% statement, branch, and line test coverage.
