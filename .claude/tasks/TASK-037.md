---
id: TASK-037
planId: PLAN-007
title: "Astro Adapter Real Build & astro check"
role: astro
status: todo
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-004, TASK-007, TASK-008]
verificationCommand: "npm run build --workspace=@rivet-kit/astro && npm run typecheck --workspace=@rivet-kit/astro"
---

# TASK-037 — Astro Adapter Real Build & astro check

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §0, §2.6 & §8 P6.2) observed:
"astro is not even installed. Astro components use Tailwind utilities, which are not shipped. env.d.ts declares *.astro as a loose function. Button renders icon as raw text. HfIcon supports external paths only."

## Scope & Target Files

- `packages/astro/package.json`
- `packages/astro/env.d.ts`
- `packages/astro/src/components/*.astro`
- `packages/astro/src/index.ts`

## Detailed Implementation Steps

1. In `packages/astro`:
   - Install `astro` and `@astrojs/check` as dependencies.
   - Replace fake `env.d.ts` with Astro's official client type definitions (`astro/client`).
   - Add scripts: `"typecheck": "astro check"`, `"build": "tsc -p tsconfig.json"`.
2. In all `.astro` components:
   - Purge unbundled Tailwind utility classes and bind standard `@rivet-kit/core` CSS classes.
   - Fix `Button.astro` to render `<HfIcon name={icon} />` instead of printing raw text strings.
   - Wire `HfIcon.astro` to the centralized `BUILTIN_GLYPHS` registry in `@rivet-kit/core`.
3. Add Vitest test harness for Astro components using container testing API (`astro/container`).
4. Run build and typecheck.

## Verification Command

```bash
npm run build --workspace=@rivet-kit/astro && npm run typecheck --workspace=@rivet-kit/astro
```

## Definition of Done

- Astro package compiles cleanly; `astro check` verifies all `.astro` files with 0 errors.
- Built-in glyphs render correctly in `HfIcon.astro`.
