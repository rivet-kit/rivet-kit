---
id: PLAN-007
title: "Adapter Quarantine, Svelte 5 Modernization & Parity"
goal: "Modernize and complete experimental adapters: refactor Svelte components to modern Svelte 5 runes ($props, $state), build with `svelte-package` and test with `svelte-check`; configure real Astro component compilation and `astro check`; configure SolidJS build with `tsup` solid preset and Vitest; bring adapter components to catalog parity."
status: completed
createdAt: 2026-10-15T08:30:00Z
---

# PLAN-007 — Adapter Quarantine, Svelte 5 Modernization & Parity

## Background & Audit Findings Addressed

The [Quality Audit (2026-10-15)](file:///Users/rex-fab-alt/Documents/private/rivet-kit/docs/rivet_kit_quality_audit.md) revealed that Astro, Svelte, and Solid packages were stub-grade implementations:

1. **Never compiled:** `astro` and `svelte` are not installed as dependencies; no build step or `dist/` output exists.
2. **Missing core parity:** Each adapter implements only 7 components (compared to 57 in Vue and 40 in React).
3. **Outdated syntax:** Svelte components use legacy Svelte 4 `export let` syntax despite marketing claims of Svelte 5 runes.
4. **Nonexistent classes & icons:** Emits classes missing from core CSS (`hf-card__body`, `hf-navbar__nav`); `Button` renders `icon` prop as raw text string; built-in SVG glyphs are not wired up.
5. **Type check holes:** Solid has loose `[key: string]: unknown` index signature; Svelte `env.d.ts` treats components as `unknown`.

## Task Map

| Task                                                                                        | Wave | Domain    | Priority | Verification Command                                                                           | Description                                                                                                                                                        |
| :------------------------------------------------------------------------------------------ | :--: | :-------- | :------: | :--------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [TASK-035](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-035.md) |  7   | svelte    |   High   | `npm run build --workspace=@rivet-kit/svelte`                                                  | Modernize Svelte adapter to modern Svelte 5 runes syntax (`$props()`, `$state()`, snippets) and configure `svelte-package` build pipeline                          |
| [TASK-036](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-036.md) |  7   | svelte/qa |   High   | `npm run typecheck --workspace=@rivet-kit/svelte && npm test --workspace=@rivet-kit/svelte`    | Install real `svelte-check`, configure Vitest with `@testing-library/svelte`, and eliminate loose type suppression shims                                           |
| [TASK-037](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-037.md) |  7   | astro     |   High   | `npm run build --workspace=@rivet-kit/astro && npm run typecheck --workspace=@rivet-kit/astro` | Install `astro`, configure build pipeline and `astro check`, remove Tailwind classes, wire `HfIcon` to core glyph registry                                         |
| [TASK-038](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-038.md) |  7   | solid     |   High   | `npm run build --workspace=@rivet-kit/solid && npm test --workspace=@rivet-kit/solid`          | Configure Solid adapter build via `tsup` solid preset, remove `[key: string]: unknown` loose index signature, and add Vitest suite with `@solidjs/testing-library` |
| [TASK-039](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-039.md) |  7   | adapters  |   High   | `npm run test`                                                                                 | Expand Svelte, Astro, and Solid component libraries to catalog parity (Buttons, Forms, Overlays, Displays, Navigation, Panels) matching `@rivet-kit/core`          |
| [TASK-040](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/tasks/TASK-040.md) |  7   | release   |   High   | `npm run typecheck && npm test && npm run build`                                               | Perform final repository-wide release readiness audit, update release-please manifest, and verify npm packaging integrity for all 6 packages                       |

## Implementation Waves

- **Wave 1 — Svelte 5 Modernization (`TASK-035`, `TASK-036`)**: Upgrade Svelte components to runes, setup build and typechecking.
- **Wave 2 — Astro & Solid Build Infrastructure (`TASK-037`, `TASK-038`)**: Install dependencies, setup build tooling, remove type shims.
- **Wave 3 — Full Catalog Parity (`TASK-039`)**: Complete all component implementations across the experimental adapters.
- **Wave 4 — Production Release Gate (`TASK-040`)**: End-to-end verification and release unfreezing.

## Acceptance Criteria

- Svelte components compile cleanly via Svelte 5 compiler with 0 legacy warnings.
- `astro check`, `svelte-check`, and `tsc --noEmit` pass with zero type errors.
- Every adapter provides built packages with ESM/CJS exports and type definitions in `dist/`.
- Full component catalog parity achieved across all 6 packages.
