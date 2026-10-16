---
id: TASK-048
planId: PLAN-009
title: "Accordion Glass Tokens, Chevron Animation & Comparison Section Remodeling"
role: components/accordion
status: done
createdAt: 2026-10-16T11:45:00Z
completedAt: 2026-10-16T12:05:00Z
deps: [TASK-046]
verificationCommand: "node scripts/check-css-classes.mjs && npm run test --workspace=@rivet-kit/react"
---

## Objective

Remodel the Accordion expanders in `ComparisonSection.tsx`:

1. Use rich obsidian emerald glass styling in dark mode and crisp sage glass in light mode.
2. Smooth rotating SVG chevrons (`hf-accordion-chevron`).
3. Complete eradication of raw ASCII triangles `▲` / `▼` and stale Tailwind utility classes.
4. Full WAI-ARIA states with keyboard accessibility.
