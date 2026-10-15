---
id: TASK-020
planId: PLAN-004
title: "Toast Notification Resilience & Lifecycle Management"
role: frontend
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T12:18:00Z
deps: [TASK-008, TASK-011]
verificationCommand: "npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3"
---

# TASK-020 — Toast Notification Resilience & Lifecycle Management

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §2.5 & §8 P3.4) found:

- React Toast: `setTimeout` has no `clearTimeout`, causing timers to leak and attempt state updates on unmounted components.
- No pause-on-hover capability.
- In Vue tests: `[Vue warn]: inject() can only be used inside setup() or functional components.` prints 4 times during test runs.

## Scope & Target Files

- `packages/react/src/components/Toast.tsx`
- `packages/react/src/hooks/useToast.ts`
- `packages/vue3/src/components/Toast.vue`
- `packages/vue3/src/composables/useToast.ts`
- `packages/vue3/src/__tests__/components/displayPrimitives.test.ts`

## Detailed Implementation Steps

1. In React `Toast.tsx`:
   - Store timer handles in a `useRef<Map<string, NodeJS.Timeout>>(new Map())`.
   - Clear timer upon item dismissal or component unmount.
   - Add mouse event listeners: `onMouseEnter` pauses remaining countdown; `onMouseLeave` resumes countdown.
2. In Vue `Toast.vue` and `useToast.ts`:
   - Refactor toast store/injection pattern to avoid naked `inject()` calls outside `setup()`.
   - Provide fallback to singleton store if injection context is absent, completely eliminating the Vue warn logs during test execution.
   - Implement pause on hover for Vue toasts.
3. In both React and Vue:
   - Support standard positions: `top-right`, `top-left`, `bottom-right`, `bottom-left`, `top-center`, `bottom-center`.
4. Run tests and assert zero `[Vue warn]` output on console.

## Verification Command

```bash
npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3
```

## Definition of Done

- Toasts clean up timers cleanly with zero memory leaks.
- Mouse hover pauses expiration timer.
- Zero `inject() can only be used inside setup()` warnings emitted during Vue test runs.
