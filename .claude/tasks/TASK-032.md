---
id: TASK-032
planId: PLAN-006
title: "Per-Package README & Package Metadata Overhaul"
role: docs
status: done
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-002, TASK-006]
verificationCommand: "npm run format:check"
---

# TASK-032 — Per-Package README & Package Metadata Overhaul

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §1, §6 & §8 P5.2) noted:
"No package README in any of the 6 packages; npm/GitHub Packages pages will be empty. CHANGELOG.md exists only for react and vue3."
Each published package must provide a dedicated, polished `README.md` describing installation, CSS imports, and quick-start code.

## Scope & Target Files

- `packages/core/README.md` (new)
- `packages/react/README.md` (new)
- `packages/vue3/README.md` (new)
- `packages/svelte/README.md` (new)
- `packages/astro/README.md` (new)
- `packages/solid/README.md` (new)
- `packages/core/CHANGELOG.md` (new)
- `README.md` (root)

## Detailed Implementation Steps

1. In each package directory, create a tailored `README.md`:
   - `@rivet-kit/core`: Design tokens, theme CSS imports, icon registry, type contracts.
   - `@rivet-kit/react`: `npm i @rivet-kit/react @rivet-kit/core`, theme CSS setup, sample `Button` and `Card` JSX example, props guide.
   - `@rivet-kit/vue3`: `npm i @rivet-kit/vue3 @rivet-kit/core`, plugin installation, SFC `<script setup>` example, slots & v-model reference.
   - `@rivet-kit/svelte`, `@rivet-kit/astro`, `@rivet-kit/solid`: Experimental status disclaimer, development instructions, preview component examples.
2. Ensure each package `package.json` contains:
   - Proper `description`, `repository`, `homepage`, `license: MIT`, `keywords`.
   - `files: ["dist", "README.md", "LICENSE"]`.
3. Align root `README.md` with accurate package statuses.

## Verification Command

```bash
npm run format:check
```

## Definition of Done

- All 6 packages contain informative, well-formatted `README.md` files.
- Npm package metadata is complete and ready for publishing.
