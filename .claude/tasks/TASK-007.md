---
id: TASK-007
planId: PLAN-002
title: "Centralize Glyph Data in Core (icons/glyphs.ts)"
role: core
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T11:14:00Z
deps: [TASK-004]
verificationCommand: "npm test --workspace=@rivet-kit/core"
---

# TASK-007 — Centralize Glyph Data in Core (icons/glyphs.ts)

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §3 & §8 P2.5) revealed extreme duplication in icons:

- `packages/vue3/src/components/HfIcon.vue` is 644 LOC containing 47 hand-written glyph SVG branches.
- `packages/react/src/components/HfIcon.tsx` is 445 LOC containing the same 47 glyph branches in a giant `switch` statement.
- Astro, Svelte, and Solid cannot access any of these 47 built-in glyphs.
- `stroke` and `strokeWidth` props are ignored.

## Scope & Target Files

- `packages/core/src/icons/glyphs.ts`
- `packages/core/src/icons/index.ts`
- `packages/react/src/components/HfIcon.tsx`
- `packages/vue3/src/components/HfIcon.vue`

## Detailed Implementation Steps

1. In `@rivet-kit/core`, create `packages/core/src/icons/glyphs.ts` exporting a dictionary of glyph paths and metadata:
   ```ts
   export interface GlyphData {
     viewBox?: string;
     d: string;
     fillRule?: 'nonzero' | 'evenodd';
     defaultStroke?: boolean;
   }
   export const BUILTIN_GLYPHS: Record<IconToken, GlyphData> = { ... };
   ```
2. Export glyph helpers from `@rivet-kit/core/icons`:
   - `getGlyph(nameOrToken: string): GlyphData | undefined`
3. Refactor React `HfIcon.tsx`:
   - Remove the 445-line switch block.
   - Look up glyph data via `getGlyph` or custom registry.
   - Render generic SVG applying `stroke`, `strokeWidth`, `fill`, and `className`. File size becomes ~45 lines.
4. Refactor Vue `HfIcon.vue`:
   - Remove the 644-line `v-if` tree.
   - Render generic SVG template driven by glyph data from core. File size becomes ~45 lines.
5. Verify all icon unit tests pass in core, react, and vue3.

## Verification Command

```bash
npm test --workspace=@rivet-kit/core
```

## Definition of Done

- 47 glyphs are defined only once in `@rivet-kit/core`.
- Both React and Vue `HfIcon` components are under 60 LOC and render all glyphs generically.
- `stroke` and `strokeWidth` props are respected.
