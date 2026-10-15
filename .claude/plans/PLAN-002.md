---
id: PLAN-002
title: "Single Design System & Tailwind Elimination"
goal: "Eliminate duplicate CSS and unbundled Tailwind utility classes. Consolidate light/dark tokens into `@rivet-kit/core/theme.css`, split monolithic `style.css` into individual component stylesheets, purge all Tailwind classes from React/Astro, and replace hard-coded Vue colors with tokens."
status: completed
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T11:28:00Z
---

# PLAN-002 — Single Design System & Tailwind Elimination

## Background & Audit Findings Addressed

The [Quality Audit (2026-10-15)](file:///Users/rex-fab-alt/Documents/private/rivet-kit/docs/rivet_kit_quality_audit.md) identified CSS architecture as the primary cause of UI breakage:

1. **Unshipped Tailwind utilities:** React components use ~150 Tailwind classes (`flex`, `text-xs`, `text-gray-500`, `bg-gray-800`, `px-3`, `rounded-lg`), but Tailwind is NOT a package dependency. As a result, margins, paddings, and colors collapse in consuming applications.
2. **Missing CSS definitions:** React components reference classes that do not exist anywhere (`hf-accordion*`, `hf-avatar`, `hf-badge`, `hf-chip`, `hf-dialog*`, `hf-drawer__content`, `hf-menu`, `hf-rating`, `hf-stats-card`, `hf-toast`, `rk-*`). Dialog has no backdrop or positioning; Toast has no stacking.
3. **Monolithic CSS duplication:** `packages/core/src/style.css` and `packages/react/src/style.css` are 974 LOC byte-identical duplicates. Theme tokens (`theme.css`) are duplicated across react and vue3.
4. **Hard-coded Vue colors:** Vue scoped styles hardcode light-theme values (e.g. `rgba(255, 255, 255, 0.72)` and dark-green text) breaking dark mode compatibility.
5. **Icon glyph duplication:** 47 SVG glyph branches are duplicated across 644 LOC in `HfIcon.vue` and 445 LOC in `HfIcon.tsx`.

## Task Map

| Task                                                                                        | Wave | Domain     | Priority | Verification Command                        | Description                                                                                                                                                               |
| :------------------------------------------------------------------------------------------ | :--: | :--------- | :------: | :------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [TASK-006](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-006.md) |  2   | styling    |   High   | `npm run build --workspace=@rivet-kit/core` | Move all light & dark theme tokens into `@rivet-kit/core/theme.css` and remove duplicate copies in react and vue3                                                         |
| [TASK-007](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-007.md) |  2   | core/icons |   High   | `npm test --workspace=@rivet-kit/core`      | Extract 47 SVG glyphs into core data registry (`icons/glyphs.ts`); refactor HfIcon in Vue and React to ~40 LOC generic renderers honoring `stroke` and `strokeWidth`      |
| [TASK-008](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-008.md) |  2   | styling    |   High   | `npm run build --workspace=@rivet-kit/core` | Split monolithic `style.css` into modular component stylesheets under `packages/core/src/styles/components/` and define all missing `hf-*` and `rk-*` classes             |
| [TASK-009](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-009.md) |  2   | tooling    |   High   | `node scripts/check-css-classes.mjs`        | Build automated CSS class validator script asserting every `hf-*` and `rk-*` class emitted by any adapter exists in core CSS                                              |
| [TASK-010](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-010.md) |  2   | react      |   High   | `npm test --workspace=@rivet-kit/react`     | Purge Tailwind classes from React Form Controls (Button, InputText, Checkbox, ToggleSwitch, Select, Slider, RadioButton, InputNumber, Password) and bind core CSS classes |
| [TASK-011](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-011.md) |  2   | react      |   High   | `npm test --workspace=@rivet-kit/react`     | Purge Tailwind classes from React Displays & Overlays (Card, Badge, Tag, Chip, Avatar, Dialog, Drawer, Toast, StatsCard, Rating) and bind core CSS classes                |
| [TASK-012](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-012.md) |  2   | vue3       |   High   | `npm test --workspace=@rivet-kit/vue3`      | Replace hard-coded colors in Vue scoped styles with CSS token variables and verify WCAG 2.1 AA contrast in light & dark modes                                             |

## Implementation Waves

- **Wave 1 — Core Tokenization & Icon Registry (`TASK-006`, `TASK-007`)**: Unify tokens in core CSS and single-source SVG glyph definitions.
- **Wave 2 — Component CSS Modularization & Enforcement (`TASK-008`, `TASK-009`)**: Split style.css, provide missing definitions, and lock in the class validator tool.
- **Wave 3 — Adapter Purge & Token Binding (`TASK-010`, `TASK-011`, `TASK-012`)**: Remove every Tailwind class from React components and tokenize Vue styles.

## Acceptance Criteria

- Zero Tailwind utility classes remaining in `packages/react/src/components/`.
- All `hf-*` and `rk-*` classes used in components pass `scripts/check-css-classes.mjs`.
- Dialog renders with full-screen centered backdrop, portal, and panel styling.
- Toast renders in fixed toast-container with proper stacking and severity color tokens.
- Light and dark themes switch cleanly using CSS custom properties from `@rivet-kit/core/theme.css`.
