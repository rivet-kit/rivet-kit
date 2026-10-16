---
id: TASK-041
planId: PLAN-008
title: "Theme Tokenization for Navbar, Footer & Dark/Light Mode Polish"
role: theme/css
status: done
createdAt: 2026-10-16T11:00:00Z
deps: [TASK-040]
verificationCommand: "npm run build --workspace=@rivet-kit/core && npm run lint"
---

# TASK-041 — Theme Tokenization for Navbar, Footer & Dark/Light Mode Polish

## Context

During landing page audit, switching from dark to light mode revealed that `navbar.css` and `footer.css` have hardcoded dark backgrounds (`rgba(4, 13, 7, 0.85)` and `#061309`) and fixed link colors (`#a7f3d0`). In light mode, these components must dynamically resolve to semantic theme tokens (`var(--color-surface-overlay)`, `var(--color-text-primary)`, `var(--color-text-secondary)`).

## Scope & Target Files

- `packages/core/src/styles/components/navbar.css`
- `packages/core/src/styles/components/footer.css`
- `apps/landing/src/styles/theme.css`
- `apps/landing/src/App.tsx`

## Implementation Steps

1. In `navbar.css`: Replace hardcoded background with `var(--color-surface-overlay, rgba(4, 13, 7, 0.85))`, border with `var(--color-border-subtle)`, brand text with `var(--color-text-primary)`, and links with `var(--color-text-secondary)`.
2. In `footer.css`: Replace hardcoded background `#061309` with `var(--color-surface-raised, #061309)` and text with `var(--color-text-secondary)`.
3. In `apps/landing/src/styles/theme.css`: Ensure `.light` mode has sufficient contrast for glass panels and text elements.
4. Verify by building core and linting.

## Verification Command

```bash
npm run build --workspace=@rivet-kit/core && npm run lint
```
