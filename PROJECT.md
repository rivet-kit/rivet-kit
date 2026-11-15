# Project: rivet-kit v1.0.0 Production Release

## Architecture

rivet-kit is a multi-framework, multi-language UI design system and component library providing full parity across:

- **Core**: `@rivet-kit/core` (CSS contracts, design tokens, glyph registry, BEM styling, codegen ASTs/schemas)
- **Web Framework Adapters**:
  - React: `@rivet-kit/react`
  - Vue 3: `@rivet-kit/vue3`
  - Svelte 5: `@rivet-kit/svelte`
  - Astro: `@rivet-kit/astro`
  - Solid: `@rivet-kit/solid`
- **Native / Backend Ecosystem**:
  - Rust: `crates/rivet-kit` (typed tokens, serde contracts, SVG glyphs, Tauri v2 / Leptos / Maud helpers)
  - Go: `pkg/rivetkit` (typed tokens, Go contracts, SVG glyphs, Templ / html/template / Wails helpers)
- **Apps & Tooling**:
  - `apps/landing`: Showcase site & documentation
  - `apps/test-harness`: Playwright E2E, a11y, and visual test runner app

Data Flow & Dependency Hierarchy:

```
                    ┌─────────────────────────┐
                    │    @rivet-kit/core      │
                    │  Tokens, BEM CSS, Types │
                    │  SVG Glyphs, Codegen    │
                    └────────────┬────────────┘
         ┌───────────────────────┼───────────────────────┐
         ▼                       ▼                       ▼
┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
│ Web Adapters     │   │ Native Crate     │   │ Go Module        │
│ React, Vue 3,    │   │ crates/rivet-kit │   │ pkg/rivetkit     │
│ Svelte 5, Astro, │   └──────────────────┘   └──────────────────┘
│ Solid            │
└────────┬─────────┘
         ▼
┌──────────────────┐
│ Apps & Testbeds  │
│ Landing, Harness │
│ Blackbox & SSR   │
└──────────────────┘
```

## Feature Inventory

| #   | Feature                                         | Description                                                                                                                                                                                                    | Milestone | Source       |
| --- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ------------ |
| 1   | Exact CSS Class Checker                         | Eliminate false-positive substring matching in `scripts/check-css-classes.mjs`, reject unbundled Tailwind and unknown classes                                                                                  | M1        | Survey R1    |
| 2   | Button Variant/Severity Separation              | Decouple `variant` (`solid`, `outlined`, `ghost`, `link`) and `severity` (`primary`, `secondary`, `success`, `info`, `warn`/`warning`, `danger`, `contrast`), define CSS rules in `button.css`                 | M1        | Survey R1    |
| 3   | Tailwind Utility Removal                        | Remove all unbundled Tailwind and `p-*` classes from 25 React and 32 Vue component files, moving styles to `@rivet-kit/core`                                                                                   | M1        | Survey R1    |
| 4   | Vue 3 Style Bundling                            | Bundle `@rivet-kit/core/style.css` in `@rivet-kit/vue3` distribution output (`dist/style.css` >= 58KB)                                                                                                         | M1        | Survey R1    |
| 5   | Package Export Leaks & Dependencies             | Point `package.json` exports to built `./dist/*` artifacts, add `@fontsource-variable/inter` to core dependencies, delete duplicate `svgs` icon directories                                                    | M1        | Survey R1    |
| 6   | Blind Any Elimination                           | Eliminate all 8 instances of blind `any` in Core types, DataTable, Column, Astro tests, Vue Vitest configs                                                                                                     | M1        | Survey R1    |
| 7   | React & Vue 3 DataTable Parity                  | React: column sorting, filtering popover, loading state, nested field paths (`user.address.city`), `rowClass`, `onRowClick`. Vue 3: built-in Paginator integration, active column sorting                      | M2        | Survey R2    |
| 8   | React MultiSelect Redesign                      | Custom searchable dropdown with combobox, option checkboxes, chip tags, and filter input matching Vue 3                                                                                                        | M2        | Survey R2    |
| 9   | Dialog & Drawer Robust Overlays                 | Header close buttons (`hf-dialog__close`, `hf-drawer__close`), auto-wired `aria-labelledby`, ref-counted body scroll lock for nested modals, focus trapping & restoration across React, Vue 3, Svelte 5, Solid | M2        | Survey R2    |
| 10  | React & Vue 3 DOM/CSS Parity                    | Align DOM structures, CSS classes, and prop contracts for AppNavbar, AppFooter, StatsCard, Badge, Card, Tabs, Menu                                                                                             | M2        | Survey R2    |
| 11  | Parity Test Suite Expansion                     | Scale `npm run test:parity` from 9 to all 48+ components with deep DOM/ARIA assertions                                                                                                                         | M2        | Survey R2    |
| 12  | HfIcon All 47 Glyphs                            | Wire Svelte, Astro, and Solid to render all 47 icons via `@rivet-kit/core` `getGlyph()` and `tokenToName` without fallback circles                                                                             | M2        | Survey R2    |
| 13  | Adapter Catalog 48-Component Parity             | Expand Svelte 5, Astro, and Solid adapters from 13 to full 48 components with Core specifications                                                                                                              | M2        | Survey R2    |
| 14  | Workspace Mutation Testing >=85%                | Expand Stryker mutation testing across `@rivet-kit/core`, `@rivet-kit/react`, `@rivet-kit/vue3` to achieve workspace mutation score >=85%                                                                      | M3        | Survey R3    |
| 15  | Playwright Config & Visual Isolation            | Isolate visual regression specs in `playwright.config.ts`, eliminate project collisions, resolve `buttons-mobile-dark.png` visual diff                                                                         | M3        | Survey R3    |
| 16  | Full E2E & WCAG 2.1 AA A11y Suite               | Expand Playwright E2E and axe-core WCAG 2.1 AA coverage to all 48+ components across React and Vue 3 with zero violations                                                                                      | M3        | Survey R3    |
| 17  | CI Workflow Test Gates                          | Enforce E2E, a11y, visual regression, parity, and mutation test gates in `.github/workflows/ci.yml`                                                                                                            | M3        | Survey R3    |
| 18  | Blackbox Consumer Validation Harness            | Automated `npm pack` tarball test harness validating isolated zero-Tailwind apps (React, Vue 3, Svelte, Astro, Solid) with Playwright computed-style assertions                                                | M4        | Survey R4    |
| 19  | SSR & Hydration Blackbox Suites                 | Blackbox SSR verification for Next.js App Router, Nuxt 3, SvelteKit, and Astro verifying zero hydration errors or window/document crashes                                                                      | M4        | Survey R4    |
| 20  | DocsPlayground & Landing Cleanup                | Expand DocsPlayground to all 48+ components in `apps/test-harness`, remove 373 lines of hand-rolled `utilities.css` shims from `apps/landing`                                                                  | M4        | Survey R4    |
| 21  | Packaging Budgets & Release Workflow            | Configure bundle-size budgets, npm provenance attestations (`id-token: write`), and v1.0.0 dry-run release workflow                                                                                            | M4        | Survey R4    |
| 22  | Core Codegen AST & Schema Generator             | Build deterministic JSON Schema and AST generator in `@rivet-kit/core` for tokens, CSS classes, props, SVG icon glyphs                                                                                         | M5        | Survey R5    |
| 23  | Rust Crate `crates/rivet-kit`                   | Build official Rust crate with typed tokens, serde contracts, SVG glyph renderer, template helpers, passing `cargo test`                                                                                       | M5        | Survey R5    |
| 24  | Go Module `pkg/rivetkit`                        | Build official Go module with typed tokens, struct contracts, SVG glyph renderer, template helpers, passing `go test ./...`                                                                                    | M5        | Survey R5    |
| 25  | Cross-Language HTML/CSS Parity Tests            | Cross-language tests asserting HTML markup and CSS classes produced by Rust and Go renderers match Core contracts                                                                                              | M5        | Survey R5    |
| 26  | Final Milestone: 100% E2E Pass (Tiers 1-4)      | Validate and pass 100% of the comprehensive opaque-box E2E test suite published by the E2E Testing Track                                                                                                       | M6        | Survey Final |
| 27  | Final Milestone: Adversarial Hardening (Tier 5) | White-box adversarial testing by Challengers to eliminate untested code paths and edge case bugs                                                                                                               | M6        | Survey Final |
| 28  | E2E Test Infrastructure & Test Suite            | Design and build opaque-box requirement-driven test harness and test cases (Tiers 1-4: Feature, Boundary, Pairwise, Scenarios) publishing `TEST_READY.md`                                                      | E2E Track | Survey Test  |

## Milestones

| #   | Name                                                   | Scope                                                                                                                                        | Dependencies            | Status      |
| --- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- | ----------- |
| E2E | E2E Testing Track                                      | Requirements-driven opaque-box test infra & test suite (Tiers 1-4), publishing `TEST_READY.md`                                               | none                    | IN_PROGRESS |
| M1  | Core CSS Contracts, Token Integrity & Packaging        | Features 1–6 (check-css-classes, Button styles, Tailwind removal, Vue 3 bundling, export leaks, any types)                                   | none                    | IN_PROGRESS |
| M2  | Framework Component Parity & Completeness              | Features 7–13 (DataTable, MultiSelect, Dialog/Drawer overlays, DOM/CSS parity, test:parity, HfIcon glyphs, Svelte/Astro/Solid 48 components) | M1                      | PLANNED     |
| M3  | Mutation Testing, Playwright E2E & A11y CI Gates       | Features 14–17 (Stryker >=85%, Playwright visual/e2e isolation, axe-core a11y 48+ components, CI workflow gates)                             | M1, M2                  | PLANNED     |
| M4  | Blackbox Consumer Validation, SSR & Release Packaging  | Features 18–21 (npm pack tarball consumer harness, SSR hydration blackbox, DocsPlayground 48 components, landing cleanup, budgets/release)   | M1, M2                  | PLANNED     |
| M5  | Rust and Go Ecosystem Packages                         | Features 22–25 (Core codegen, crates/rivet-kit, pkg/rivetkit, cargo/go tests, cross-language parity)                                         | M1                      | PLANNED     |
| M6  | Final Milestone: E2E 100% Pass & Adversarial Hardening | Features 26–27 (Phase 1: 100% pass on Tiers 1-4 from TEST_READY.md; Phase 2: Tier 5 adversarial hardening)                                   | M1, M2, M3, M4, M5, E2E | PLANNED     |

## Interface Contracts

### Button Contract (Core ↔ All Frameworks)

- Modifiers emitted:
  - Base: `hf-btn`, `rk-btn`
  - Variant: `hf-btn--${variant}` where `variant` is `"solid" | "outlined" | "ghost" | "link"`
  - Severity: `hf-btn--${severity}` where `severity` is `"primary" | "secondary" | "success" | "info" | "warn" | "danger" | "contrast"` (normalize `"warning"` -> `"warn"`)
  - Size: `hf-btn--${size}` where `size` is `"sm" | "md" | "lg"`
- Core CSS rules define CSS custom properties (`--hf-btn-bg`, `--hf-btn-fg`, `--hf-btn-color-base`, `--hf-btn-border`, `--hf-btn-shadow`) per severity and apply them under variant classes.

### Overlay Focus & Scroll Lock Contract (Core ↔ All Adapters)

- Body Scroll Lock Manager in `@rivet-kit/core`:
  - `lockBodyScroll(): void` (increments ref count; locks `document.body.style.overflow = "hidden"` at count 1)
  - `unlockBodyScroll(): void` (decrements ref count; restores original overflow when count reaches 0)
- Dialog / Drawer Header Contract:
  - Header title container with `<h3 id={headerId}>`
  - Dialog / Drawer root has `role="dialog"`, `aria-modal="true"`, `aria-labelledby={headerId}`
  - Header close button with `class="hf-dialog__close"` / `class="hf-drawer__close"`, `aria-label="Close"` calling dismiss handler when `closable !== false`

### Glyph Renderer Contract (Core ↔ Svelte, Astro, Solid, Rust, Go)

- Function signature in `@rivet-kit/core`:
  `getGlyph(nameOrToken?: string): GlyphData`
  `tokenToName(token: IconToken): IconName`
- `GlyphData` structure:
  - `viewBox: string` (e.g. `"0 0 24 24"`)
  - `stroke: string`
  - `strokeWidth: number`
  - `strokeLinecap: string`
  - `strokeLinejoin: string`
  - `fill: string`
  - `elements: Array<{ tag: "path" | "circle" | "rect", attrs: Record<string, string | number> }>`
- Adapters render actual SVG nodes dynamically, eliminating fallback circles.

### Rust & Go Codegen Contract (Core ↔ crates/rivet-kit & pkg/rivetkit)

- Schema files emitted at `packages/core/dist/schema/`:
  - `tokens.json`: All CSS custom property tokens and default values
  - `glyphs.json`: All 47 SVG glyph definitions with path instructions
  - `components.json`: Component prop definitions and CSS class bindings
- Rust crate `crates/rivet-kit` and Go module `pkg/rivetkit` consume generated types and render HTML/SVG matching Core specifications.

## Code Layout

- `packages/core/`: Base CSS (`src/styles/`), tokens (`src/theme/`), icons (`src/icons/`), types (`src/components/*.types.ts`), codegen (`src/codegen/`).
- `packages/react/`: React adapter (`src/components/`, `src/hooks/`, `src/icons/`).
- `packages/vue3/`: Vue 3 adapter (`src/components/`, `src/composables/`, `src/icons/`).
- `packages/svelte/`: Svelte 5 adapter (`src/components/`).
- `packages/astro/`: Astro adapter (`src/components/`).
- `packages/solid/`: Solid adapter (`src/components/`).
- `crates/rivet-kit/`: Official Rust crate (`src/lib.rs`, `src/tokens.rs`, `src/glyphs.rs`, `src/components/`, `tests/`).
- `pkg/rivetkit/`: Official Go module (`tokens.go`, `glyphs.go`, `components.go`, `*_test.go`).
- `apps/test-harness/`: Playwright E2E and DocsPlayground test application.
- `apps/landing/`: Official showcase website.
- `tests/blackbox/`: Isolated tarball consumer harness & SSR blackbox suites.
- `e2e/`: Playwright visual, a11y, and functional tests.
