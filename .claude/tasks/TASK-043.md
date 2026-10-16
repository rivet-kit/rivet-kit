---
id: TASK-043
planId: PLAN-008
title: "Icon Registry, Pictogrammers & Interactive Palette Polish"
role: icons
status: done
createdAt: 2026-10-16T11:00:00Z
deps: [TASK-041]
verificationCommand: "npm test --workspace=@rivet-kit/core && npm test --workspace=@rivet-kit/react"
---

# TASK-043 — Icon Registry, Pictogrammers & Interactive Palette Polish

## Context

Verify full glyph rendering across all core and external registered icons (e.g. Pictogrammers `@mdi/js`), and add interactive click-to-copy or preview functionality to `IconBrowserSection`.

## Scope & Target Files

- `packages/core/src/icons/iconRegistry.ts`
- `packages/core/src/icons/glyphs.ts`
- `apps/landing/src/sections/IconBrowserSection.tsx`

## Implementation Steps

1. Verify built-in glyph fallbacks and custom registration functions.
2. In `IconBrowserSection.tsx`, wire up interactive click handlers on the icon cards so users receive immediate toast feedback and copy the icon syntax to clipboard.
3. Validate with unit tests in core and react packages.

## Verification Command

```bash
npm test --workspace=@rivet-kit/core && npm test --workspace=@rivet-kit/react
```
