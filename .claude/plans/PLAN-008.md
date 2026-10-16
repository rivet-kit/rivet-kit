---
id: PLAN-008
title: "Universal Component Polish, Theme Switching & Deep Defect Remediation"
goal: "Execute 100% deep remediation across all 52 components and landing page: resolve light/dark mode contrast bugs in navbar/footer, standardize internal padding & optical heights across form controls and action buttons, expand and verify Pictogrammers/MDI icon resolution, and harden keyboard navigation & two-way binding across all framework adapters."
status: completed
completedAt: 2026-10-16T11:40:00Z
---

# PLAN-008 — Universal Component Polish, Theme Switching & Deep Defect Remediation

## Background & Audit Findings Addressed

Following the baseline remediation (Plans 001–007), a comprehensive browser and code-level audit revealed fine-grained design and functional defects requiring systematic hardening:

1. **Light / Dark Mode Contrast**:
   - `navbar.css` and `footer.css` used hardcoded dark backgrounds (`rgba(4, 13, 7, 0.85)` and `#061309`) and emerald links (`#a7f3d0`), creating contrast failures when switching to light mode.
   - Glass cards in `apps/landing` need variable-backed elevation and border contrast in light mode.
2. **Component Internal Padding & Spacing**:
   - Standardize optical line-heights and padding across inputs, selects, textareas, and buttons across all framework adapters.
   - Prevent label crowding against leading/trailing icons with consistent flex gaps (`gap: 0.5rem`).
3. **Icon Rendering & Extensibility**:
   - Verify built-in SVG glyphs and custom registered external icons (Pictogrammers / `@mdi/js`) render reliably across React, Vue, Svelte, Solid, and Astro.
   - Wire interactive icon copying / preview handlers in `IconBrowserSection`.
4. **Interactive Two-Way Binding & Modal Semantics**:
   - Ensure form controls in live playgrounds (`PlaygroundSection`) update state seamlessly.
   - Guarantee WAI-ARIA modal semantics, focus trapping, and backdrop dismissal on `Dialog` and `Drawer`.

## Task Map

| Task                                                                                        | Domain        | Priority | Verification Command                                                            | Description                                                                                                                                                                                                         |
| :------------------------------------------------------------------------------------------ | :------------ | :------: | :------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [TASK-041](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-041.md) | theme/css     |   High   | `npm run build --workspace=@rivet-kit/core && npm run lint`                     | Theme Tokenization: Replace hardcoded dark colors in `navbar.css` and `footer.css` with dynamic CSS theme variables (`--color-surface-overlay`, `--color-text-primary`) supporting flawless dark/light transitions. |
| [TASK-042](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-042.md) | components/ui |   High   | `node scripts/check-css-classes.mjs && npm test`                                | Internal Padding & Optical Alignment: Standardize padding, min-heights (44px/2.75rem touch targets), and icon gaps across buttons, form inputs, badges, and cards.                                                  |
| [TASK-043](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-043.md) | icons         |   High   | `npm test --workspace=@rivet-kit/core && npm test --workspace=@rivet-kit/react` | Icon Registry & Pictogrammers Integration: Verify complete glyph coverage and interactive clipboard/preview handlers in landing page `IconBrowserSection`.                                                          |
| [TASK-044](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-044.md) | landing/ux    |   High   | `npm run build --workspace=@rivet-kit/landing && npm test:parity`               | Landing UI/UX & Live Playground Polish: Verify two-way binding on all interactive playground controls, responsive framework switcher tabs, and light/dark mode elevation.                                           |
| [TASK-045](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-045.md) | docs/tracking |   High   | `npm run typecheck && npm test && npm run build`                                | Audit Tracking & Specification Verification: Update all 52 component specification documents in `docs/components/` with verified status, resolving any remaining issues.                                            |

## Definition of Done

- 100% clean dark/light mode switching on landing page and across all components.
- Zero contrast failures or clipping in both theme modes.
- All 52 component markdown files in `docs/components/` accurately track props, slots, emits, styles, and audit status.
- Verification pipeline (`npm run format:check && npm run lint && npm run typecheck && npm test && npm run test:parity && npm run build`) passes cleanly with exit code 0.
