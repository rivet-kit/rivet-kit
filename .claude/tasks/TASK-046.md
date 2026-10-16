---
id: TASK-046
planId: PLAN-009
title: "Fix Dark/Light Mode Tokens & Synchronize Root Attributes across Core & Landing"
role: theme/core
status: done
createdAt: 2026-10-16T11:45:00Z
completedAt: 2026-10-16T12:01:30Z
deps: []
verificationCommand: "npm run build --workspace=@rivet-kit/core && npm run lint"
---

## Objective

Ensure seamless, high-contrast, beautiful dark and light mode switching across all core components and landing pages:

1. Guarantee `:root.dark`, `.dark`, `[data-theme="dark"]` activate dark mode tokens in `theme-dark.css`.
2. Guarantee `:root.light`, `.light`, `[data-theme="light"]` activate light mode tokens in `theme.css`.
3. In `apps/landing/src/App.tsx`, synchronize `document.documentElement` class list (`dark` / `light`) and attribute `data-theme`.
4. Align landing page token variables with core tokens so zero white/dark color mismatch occurs.
