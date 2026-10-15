---
id: TASK-009
planId: PLAN-002
title: "Automated CSS Class Validator Script"
role: tooling
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T11:22:00Z
deps: [TASK-008]
verificationCommand: "node scripts/check-css-classes.mjs"
---

# TASK-009 — Automated CSS Class Validator Script

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §2.1 & §8 P2.2) observed:
"Classes with no CSS at all: ... for c in $(grep -rhoE 'hf-[a-z0-9_-]+' packages/react/src/components); do grep -q \".$c\" packages/react/src/style.css || echo $c; done"
To prevent style drift and unstyled components from ever shipping again, we need an automated validator script that runs in CI.

## Scope & Target Files

- `scripts/check-css-classes.mjs`
- `package.json`

## Detailed Implementation Steps

1. Create `scripts/check-css-classes.mjs`:
   - Parse all CSS rules from `packages/core/src/styles/components/*.css` and `packages/core/src/style.css`.
   - Scan all source files in `packages/react/src/components/`, `packages/vue3/src/components/`, `packages/astro/src/components/`, `packages/svelte/src/components/`, `packages/solid/src/components/`.
   - Extract every CSS class beginning with `hf-` or `rk-`.
   - For every extracted class name, verify that it or a matching prefix exists in the core CSS rules.
   - If any undefined classes are discovered, print an informative error listing the component, line number, and missing class, and exit with status 1.
2. In `package.json`, add script `"lint:css": "node scripts/check-css-classes.mjs"`.
3. Add `npm run lint:css` to the main `npm run lint` script.

## Verification Command

```bash
node scripts/check-css-classes.mjs
```

## Definition of Done

- Validator script inspects all adapter components and checks against core CSS.
- Exits 0 when all classes are defined, exits 1 when orphan classes are detected.
