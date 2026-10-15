---
id: TASK-002
planId: PLAN-001
title: "Adapter Quarantine Strategy & Release Decoupling"
role: devops
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T08:59:00Z
deps: [TASK-001]
verificationCommand: "npm run format:check && npm run lint"
---

# TASK-002 — Adapter Quarantine Strategy & Release Decoupling

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §2.6 & §8 P1.2) recommended freezing Astro, Svelte, and Solid as `experimental` and decoupling them from production release configurations until Vue 3 and React satisfy the Definition of Done.

## Scope & Target Files

- `README.md`
- `package.json`
- `packages/astro/package.json`
- `packages/svelte/package.json`
- `packages/solid/package.json`
- `release-please-config.json`
- `.release-please-manifest.json`

## Detailed Implementation Steps

1. In root `README.md`:
   - Update the status table to clearly state:
     - `@rivet-kit/core`: Foundation / Active
     - `@rivet-kit/vue3`: Production Candidate (DoD hardening)
     - `@rivet-kit/react`: Production Candidate (DoD hardening)
     - `@rivet-kit/svelte`: Experimental / Quarantined
     - `@rivet-kit/astro`: Experimental / Quarantined
     - `@rivet-kit/solid`: Experimental / Quarantined
2. In `packages/astro/package.json`, `packages/svelte/package.json`, `packages/solid/package.json`:
   - Add `"private": true` or tag version with `-experimental` / `0.0.0-experimental` to prevent accidental npm publishing of non-functional stubs.
   - Add descriptive notice in package descriptions: `"Experimental adapter — under active development"`.
3. In `release-please-config.json` and `.release-please-manifest.json`:
   - Exclude or mark experimental for astro, svelte, and solid packages so release-please only publishes verified packages.

## Verification Command

```bash
npm run format:check && npm run lint
```

## Definition of Done

- Uncompiled adapters are safely quarantined and cannot be published accidentally.
- Root README accurately documents adapter maturity stages.
