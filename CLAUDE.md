# Rivet Kit — Agent Handbook & Orchestrator Guide

Multi-framework UI component ecosystem (Core, React, Vue 3, Astro, Svelte, Solid) with unified design tokens and strict accessibility.

## Nexus Orchestrator Integration

This repository is orchestrated via **Nexus Orchestrator** running locally:

- Daemon API: `http://localhost:63987/api` (Task queue, backlog drafts, project brain)
- MCP Server: `http://127.0.0.1:63988/mcp` (Tool execution & agent context)
- Quality Audit Source: `docs/rivet_kit_quality_audit.md` (Baseline ground truth)
- Master Plan: `.claude/orchestrator-index.md` and `.claude/plans/PLAN-*.md`
- Tasks: `.claude/tasks/TASK-*.md` tracked in `.claude/orchestrator.json`

### Workflow for Agents

1. **Check context first:** Inquire Nexus brain or read `CLAUDE.md` and `.nexus/policy.json` before touching files.
2. **One task at a time:** Work only on the claimed task in `.claude/tasks/TASK-NNN.md`.
3. **Tests first:** Add or update tests before modifying component implementations.
4. **Deterministic verification:** Always run the task's `verificationCommand` before completion.
5. **Report status:** Update task status in `.claude/orchestrator.json` and report back to Nexus.

## Core Architectural Invariants

1. **Single Source of Truth:** `@rivet-kit/core` defines all types, contracts, design tokens, and glyph metadata. No adapter may declare conflicting local props.
2. **Unified Styling:** Components must NEVER use unbundled utility classes (e.g. Tailwind). All styles must use `@rivet-kit/core/theme.css` tokens and `@rivet-kit/core` component CSS classes.
3. **No Boss Files:** Maximum 500 LOC per source file. Decompose large components into focused submodules.
4. **Adapter Quarantine:** Astro, Svelte, and Solid are quarantined as experimental until Core, React, and Vue 3 reach 100% Definition of Done.
5. **No Blind Any:** Strict typing across all packages; no `any` casts or type suppression shims.
6. **Accessibility (WAI-ARIA):** All interactive primitives must follow WAI-ARIA APG patterns (keyboard navigation, focus traps, role attributes).

## Repository Map

- `packages/core` — Design tokens (`theme.css`), component CSS (`styles/components/*.css`), glyph registry (`icons/glyphs.ts`), and TypeScript contracts (`*.types.ts`).
- `packages/react` — React component adapter, hooks (`useAppBreakpoints`, `useToast`), Vitest tests.
- `packages/vue3` — Vue 3 SFC component adapter, composables, Vitest tests.
- `packages/astro` — Astro adapter (quarantined/experimental).
- `packages/svelte` — Svelte adapter (migrating to Svelte 5 runes, quarantined/experimental).
- `packages/solid` — SolidJS adapter (quarantined/experimental).
- `apps/landing` — Showcase website & catalog demo.
- `docs/` — Quality audits, architecture guides, and orchestration specifications.
- `.claude/` — Nexus Orchestrator plan registry, task files, and state machine database.
- `.nexus/` — Orchestrator policy and verification rules.

## Commands

Always use **Node 24** (`source ~/.nvm/nvm.sh && nvm use 24` or `.nvmrc`):

- `npm run lint` — Runs `oxlint` with `--max-warnings 0`
- `npm run format:check` — Runs `oxfmt --check`
- `npm run format` — Auto-formats with `oxfmt`
- `npm run typecheck` — Builds core & react then runs `tsc --noEmit` / `vue-tsc` across all workspaces
- `npm test` — Executes Vitest suites across workspaces
- `npm run test:coverage` — Runs test suites with coverage thresholds
