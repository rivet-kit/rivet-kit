---
id: TASK-012
planId: PLAN-002
title: "Tokenize Vue Scoped Styles & Verify WCAG AA Contrast"
role: vue3
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T11:28:00Z
deps: [TASK-006]
verificationCommand: "npm test --workspace=@rivet-kit/vue3"
---

# TASK-012 — Tokenize Vue Scoped Styles & Verify WCAG AA Contrast

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §2.3 & §8 P2.4) found:
"For example, `Card.vue` uses `background: rgba(255,255,255,0.72)` with dark-green text. These are hard-coded, not tokens, so cards look wrong on dark backgrounds. The same pattern appears across scoped Vue styles."

## Scope & Target Files

- `packages/vue3/src/components/Card.vue`
- `packages/vue3/src/components/DataTable.vue`
- `packages/vue3/src/components/` (all SFCs with `<style scoped>`)

## Detailed Implementation Steps

1. Audit all Vue Single File Components containing `<style scoped>` for hard-coded hex or rgba color literals.
2. In `Card.vue`, replace `rgba(255,255,255,0.72)` with `var(--rk-surface-card)` and text color with `var(--rk-text-color)`.
3. In `DataTable.vue` and other components, replace hard-coded borders and backgrounds with `var(--rk-border-color)`, `var(--rk-surface-ground)`, and semantic severity tokens.
4. Verify contrast ratios in both light and dark themes using WCAG 2.1 AA standards (minimum 4.5:1 for normal text, 3:1 for large text and UI components).
5. Run Vue unit test suite to ensure tests pass without visual regressions.

## Verification Command

```bash
npm test --workspace=@rivet-kit/vue3
```

## Definition of Done

- Zero hard-coded theme colors in Vue scoped styles.
- Components dynamically adapt to light and dark theme token switches with WCAG AA compliance.
