---
id: TASK-006
planId: PLAN-002
title: "Centralize Design Tokens in @rivet-kit/core/theme.css"
role: styling
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T11:10:00Z
deps: [TASK-004]
verificationCommand: "npm run build --workspace=@rivet-kit/core"
---

# TASK-006 — Centralize Design Tokens in @rivet-kit/core/theme.css

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §3 & §8 P2.1) noted that `packages/vue3/src/theme/theme.css` and `packages/react/src/theme/theme.css` (193 LOC each) are identical duplicates. The theme CSS defines custom properties for light and dark modes, but consumers must import adapter-specific theme files.

## Scope & Target Files

- `packages/core/src/theme.css`
- `packages/core/package.json`
- `packages/react/src/theme/theme.css`
- `packages/vue3/src/theme/theme.css`

## Detailed Implementation Steps

1. Move the canonical theme variables to `packages/core/src/theme.css`.
2. Ensure it includes comprehensive CSS custom properties:
   - Colors: Primary, Secondary, Success, Warn, Danger, Info, Contrast (surface, foreground, border, hover, active).
   - Surfaces: Background, Surface ground, Surface card, Surface overlay.
   - Text: Text color, Text muted, Text subtle.
   - Radii, shadows, transitions, z-indexes (dialog backdrop, modal, toast, tooltip).
   - Dark mode: `[data-theme='dark']` and `@media (prefers-color-scheme: dark)`.
3. In `packages/core/package.json`, export `./theme.css`:
   ```json
   "exports": {
     ".": "./dist/index.js",
     "./theme.css": "./dist/theme.css",
     "./style.css": "./dist/style.css"
   }
   ```
4. Replace the duplicate files in React and Vue with re-exports or direct imports from `@rivet-kit/core/theme.css`.
5. Run core build and verify `dist/theme.css` is generated and packaged.

## Verification Command

```bash
npm run build --workspace=@rivet-kit/core
```

## Definition of Done

- Design tokens reside exclusively in `@rivet-kit/core/theme.css`.
- Both light and dark theme variables are fully declared and exported.
- No duplicate copies in react or vue3.
