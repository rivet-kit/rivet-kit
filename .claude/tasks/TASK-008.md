---
id: TASK-008
planId: PLAN-002
title: "Split Monolithic style.css into Component-Level CSS in Core"
role: styling
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T11:19:00Z
deps: [TASK-006]
verificationCommand: "npm run build --workspace=@rivet-kit/core"
---

# TASK-008 — Split Monolithic style.css into Component-Level CSS in Core

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §2.1, §3 & §8 P2.2) discovered:

- `packages/core/src/style.css` and `packages/react/src/style.css` are 974 LOC byte-identical duplicates.
- Multiple classes used in React/Vue/Astro components have no CSS definitions anywhere:
  `hf-accordion*`, `hf-avatar`, `hf-badge`, `hf-chip`, `hf-dialog*`, `hf-drawer__content`, `hf-menu`, `hf-rating`, `hf-stats-card`, `hf-toast`, `hf-navbar__custom-actions`, `hf-footer__recaptcha`, and `rk-*` classes.
- As a consequence, Dialog has no backdrop or positioning, Toast has no stacking, and Badge/Chip/Avatar/Rating render unstyled.

## Scope & Target Files

- `packages/core/src/styles/components/` (new directory)
- `packages/core/src/style.css`
- `packages/react/src/style.css` (delete or point to core)

## Detailed Implementation Steps

1. Create modular stylesheets under `packages/core/src/styles/components/`:
   - `button.css`, `badge.css`, `card.css`, `dialog.css`, `drawer.css`, `toast.css`, `menu.css`, `accordion.css`, `tabs.css`, `datatable.css`, `avatar.css`, `chip.css`, `tag.css`, `rating.css`, `stats-card.css`, `input.css`, `select.css`, `toggle.css`, `navbar.css`, `footer.css`.
2. Add full CSS definitions for all missing classes:
   - `hf-dialog` (fixed overlay, backdrop with blur, centered card container, animations, responsive widths).
   - `hf-drawer` (fixed slide-out panels: left, right, top, bottom, backdrop).
   - `hf-toast` (fixed viewport corner container, stacking order, progress bar, dismiss animations).
   - `hf-accordion` (header, trigger, chevron rotation, expandable content).
   - `hf-badge`, `hf-chip`, `hf-avatar`, `hf-rating`, `hf-stats-card`.
   - `rk-*` class aliases for backward compatibility.
3. In `packages/core/src/style.css`, import all component CSS files via `@import`.
4. Delete duplicate copy in `packages/react/src/style.css` and configure React to import core's CSS directly.

## Verification Command

```bash
npm run build --workspace=@rivet-kit/core
```

## Definition of Done

- Component styles are modularized into individual files under 300 LOC.
- All missing `hf-*` classes identified in audit §2.1 are fully implemented.
- `packages/core/dist/style.css` bundles all modular component CSS.
