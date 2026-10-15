---
id: TASK-019
planId: PLAN-004
title: "Dialog & Drawer Overlay Hardening (React & Vue)"
role: frontend
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T12:13:00Z
deps: [TASK-008, TASK-011]
verificationCommand: "npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3"
---

# TASK-019 — Dialog & Drawer Overlay Hardening (React & Vue)

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §2.5 & §8 P3.3) revealed critical accessibility and functional defects in overlays:
"Dialog (React and Vue): no Escape-to-close (Vue has zero matches), no focus trap, no focus return, no body scroll lock, no portal."
When a Dialog opens, the user can tab out of the modal, background scrolling is not locked, pressing Escape does nothing, and dismissing does not restore focus to the trigger element.

## Scope & Target Files

- `packages/react/src/components/Dialog.tsx`
- `packages/react/src/components/Drawer.tsx`
- `packages/vue3/src/components/Dialog.vue`
- `packages/vue3/src/components/Drawer.vue`

## Detailed Implementation Steps

1. Portal / Teleport rendering:
   - In React, render modals into `createPortal(..., document.body)`.
   - In Vue, wrap modal markup in `<Teleport to="body">`.
2. Escape Key Listener:
   - Attach global `keydown` listener when visible; invoke `onClose` / `update:visible(false)` when `e.key === 'Escape'`.
3. Backdrop Dismiss:
   - Clicking the backdrop mask (outside dialog container) dismisses modal if `dismissableMask` is true (default true).
4. Focus Trapping & Restoration:
   - Save `document.activeElement` when modal opens.
   - When tabbing within modal, trap focus so Tab on last focusable element wraps to first, and Shift+Tab on first wraps to last.
   - Restore focus to previous active element upon close.
5. Body Scroll Lock:
   - Set `document.body.style.overflow = 'hidden'` while modal is mounted/visible, restoring previous style on cleanup.
6. Write unit tests asserting Escape key close, focus trap wrap, and scroll lock behavior in both React and Vue.

## Verification Command

```bash
npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3
```

## Definition of Done

- Dialog and Drawer teleport to body, trap focus, dismiss on Escape, restore trigger focus, and prevent background scroll in both React and Vue.
