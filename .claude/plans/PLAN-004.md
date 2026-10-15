---
id: PLAN-004
title: "Overlay Semantics, Accessibility & State Hardening"
goal: "Implement production-grade overlay semantics (DOM teleports, focus traps, Escape-to-close, body scroll lock, focus return) and full WAI-ARIA APG compliance for Dialog, Drawer, Toast, Menu, Tabs, Accordion, Rating, Slider, and MultiSelect across React and Vue."
status: completed
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T12:28:00Z
---

# PLAN-004 — Overlay Semantics, Accessibility & State Hardening

## Background & Audit Findings Addressed

The [Quality Audit (2026-10-15)](file:///Users/rex-fab-alt/Documents/private/rivet-kit/docs/rivet_kit_quality_audit.md) highlighted critical usability, accessibility, and lifecycle defects:

1. **Dialog and Drawer defects:** No Escape key listener (Vue has 0 matches), no focus trap, no focus return to trigger element, no document body scroll lock, and no native portal/teleport mechanism.
2. **Toast lifecycle bugs:** React `Toast` uses `setTimeout` without `clearTimeout`, causing memory/timer leaks on unmount. No pause on hover. Vue tests trigger `[Vue warn]: inject() can only be used inside setup()` warnings due to improper composition context.
3. **Keyboard navigation gaps:** Menu, Tabs, Accordion, Rating, Slider, and MultiSelect lack arrow key navigation (ArrowUp/Down/Left/Right) and Home/End handling specified by WAI-ARIA Authoring Practices Guide (APG).
4. **Composables parity:** React `useAppBreakpoints` is 7% covered and diverges from Vue's composable.

## Task Map

| Task                                                                                        | Wave | Domain      | Priority | Verification Command                                                            | Description                                                                                                                                                                      |
| :------------------------------------------------------------------------------------------ | :--: | :---------- | :------: | :------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [TASK-019](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-019.md) |  4   | overlays    |   High   | `npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3` | Implement native DOM portal/teleport, Escape listener, backdrop click dismiss, focus trapping, focus restoration, and body scroll lock for Dialog & Drawer in both React and Vue |
| [TASK-020](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-020.md) |  4   | feedback    |   High   | `npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3` | Fix Toast lifecycle: add timer cleanup on unmount, pause on mouse hover, dynamic stacking/container, and eliminate Vue `inject()` test warnings                                  |
| [TASK-021](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-021.md) |  4   | a11y        |   High   | `npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3` | Implement WAI-ARIA APG keyboard navigation (arrow keys, Home/End, Enter/Space) and ARIA attributes for Menu, Tabs, Accordion, Rating, Slider, and MultiSelect                    |
| [TASK-022](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-022.md) |  4   | composables |  Medium  | `npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3` | Unify responsive breakpoints logic between React `useAppBreakpoints` hook and Vue `useAppBreakpoints` composable with 100% test coverage                                         |

## Implementation Waves

- **Wave 1 — Overlay Infrastructure (`TASK-019`, `TASK-020`)**: Standardize teleport/portal handling and lifecycle memory management for Dialog, Drawer, and Toast.
- **Wave 2 — Keyboard & APG Navigation (`TASK-021`)**: Add standardized keyboard handlers and accessibility state attributes to interactive primitives.
- **Wave 3 — Composable Parity (`TASK-022`)**: Align responsive breakpoint hooks across frameworks.

## Acceptance Criteria

- Pressing Escape closes visible Dialog and Drawer, returning focus to the activator element.
- Tab key loops inside active Dialog (focus trap) and document body scroll is disabled while open.
- Toasts clean up timers cleanly when dismissed or unmounted; zero `[Vue warn]: inject()` warnings in test logs.
- Arrow keys traverse Menu, Tabs, and Accordion items according to WAI-ARIA APG specs.
