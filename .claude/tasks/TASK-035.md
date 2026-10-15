---
id: TASK-035
planId: PLAN-007
title: "Svelte Adapter Modernization to Svelte 5 Runes"
role: svelte
status: todo
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-004, TASK-007, TASK-008]
verificationCommand: "npm run build --workspace=@rivet-kit/svelte"
---

# TASK-035 — Svelte Adapter Modernization to Svelte 5 Runes

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §0, §2.6 & §8 P6.1) revealed:
"Svelte 5 runes (landing text): All Svelte components use the legacy Svelte 4 export let syntax. svelte is not even installed."
To deliver on the Svelte 5 promise, the adapter must be modernized to modern Svelte 5 runes (`$props()`, `$state()`, snippets) and configured with `@sveltejs/package`.

## Scope & Target Files

- `packages/svelte/package.json`
- `packages/svelte/src/components/*.svelte`
- `packages/svelte/src/index.ts`

## Detailed Implementation Steps

1. Install `svelte` (v5.x) and `@sveltejs/package` in `packages/svelte`.
2. Refactor all `.svelte` components from Svelte 4 `export let` to Svelte 5 `$props()`:
   ```svelte
   <script lang="ts">
     import type { BaseButtonProps } from '@rivet-kit/core';
     import HfIcon from './HfIcon.svelte';

     interface Props extends BaseButtonProps {
       onclick?: (event: MouseEvent) => void;
       children?: import('svelte').Snippet;
     }

     let {
       severity = 'primary',
       size = 'md',
       loading = false,
       disabled = false,
       icon,
       label,
       onclick,
       children
     }: Props = $props();
   </script>
   ```
3. Fix `Button.svelte` icon rendering:
   - Render `icon` as `<HfIcon name={icon} />` rather than raw text string.
4. Replace nonexistent classes (`hf-card__body`) with standard core CSS classes.
5. In `package.json`, set build script `"build": "svelte-package && tsc -p tsconfig.json"`.

## Verification Command

```bash
npm run build --workspace=@rivet-kit/svelte
```

## Definition of Done

- All Svelte components use Svelte 5 runes syntax (`$props()`, snippets).
- `svelte-package` builds ESM outputs and `.d.ts` declaration files cleanly.
