# Component Specification & Audit: `Badge`

> **Package Slug:** `badge`  
> **Canonical Core Contract:** [`packages/core/src/components/badge.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/badge.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/badge.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/badge.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                        | Contract Compliance  |
| :----------- | :----------------------: | :------------------------------------------------------------------------------------------------------------------ | :------------------: |
| **React**    |          ✅ Yes          | [`Badge.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Badge.tsx)        | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Badge.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Badge.vue)         | Strict Core Contract |
| **Svelte 5** |          ✅ Yes          | [`Badge.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/Badge.svelte) |    Svelte 5 Runes    |
| **Solid**    |          ✅ Yes          | [`Badge.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/Badge.tsx)        |    JSX Component     |
| **Astro**    |          ✅ Yes          | [`Badge.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/Badge.astro)    |     Astro Island     |

## 2. Core Interface & Props Definition

### `BaseBadgeProps`

| Property    | Type                                              | Description / Contract Constraints                            |
| :---------- | :------------------------------------------------ | :------------------------------------------------------------ |
| `value?`    | `string \| number`                                | Value or count text displayed inside the badge.               |
| `severity?` | `SeverityLevel`                                   | Semantic color theme for the badge indicator. @default 'info' |
| `size?`     | `ComponentSize \| "small" \| "large" \| "xlarge"` | Sizing scale of the badge. @default 'md'                      |

### Type Aliases & Unions

| Type Alias      | Definition                     |
| :-------------- | :----------------------------- |
| `SeverityLevel` | `ComponentSeverity \| "error"` |

## 3. Slots & Children Projection

| Slot Name | Frameworks                                                                                    | Purpose                 |
| :-------- | :-------------------------------------------------------------------------------------------- | :---------------------- |
| `default` | Vue (`<template #default>`), React (`default` prop/children), Svelte (`{#snippet default()}`) | Content projection area |

## 4. Emits & Event Handlers

Standard native event delegation supported across all framework adapters:

- **React:** `onClick`, `onChange`, `onFocus`, `onBlur`, etc.
- **Vue 3:** `@click`, `@update:modelValue`, `@change`, etc.
- **Svelte 5:** `onclick`, `onchange`, `bind:value` / `bind:checked`.

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-badge`, `.hf-badge`
- Dedicated stylesheet: [`badge.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/badge.css)
- Design Token Variable Mappings:
  - Surface & Background: `var(--color-surface)`, `var(--color-surface-card)`, `var(--color-surface-raised)`
  - Typography: `var(--color-text-primary)`, `var(--color-text-secondary)`, `var(--color-text-muted)`
  - Borders & Outlines: `var(--color-border-default)`, `var(--color-border-subtle)`, `var(--color-border-strong)`
  - Severity Palette: `var(--color-primary)`, `var(--color-success)`, `var(--color-warn)`, `var(--color-danger)`, `var(--color-info)`, `var(--color-contrast)`

## 6. Deep Dive Audit & Defect Tracking

| Audit Area                      |  Status  | Verified Behavior & Notes                                                                        |
| :------------------------------ | :------: | :----------------------------------------------------------------------------------------------- |
| **Dark / Light Mode Switching** | 🟢 Clean | Dynamic CSS variable resolution via `theme.css` and `theme-dark.css`.                            |
| **Internal Padding & Spacing**  | 🟢 Clean | Spacing adheres to token scale (`0.5rem`, `0.75rem`, `1rem`). Optical line heights standardized. |
| **Icon Rendering**              | 🟢 Clean | Integrated with core `HfIcon` and built-in/custom glyph registry.                                |
| **Functional Completeness**     | 🟢 Clean | Passes contract type tests, unit tests, and cross-framework parity tests.                        |

## 7. Hardening Roadmap & Action Items (Wave 8)

- [x] Strict TypeScript contract validation in `@rivet-kit/core`.
- [x] Cross-adapter parity suite in `tests/parity/badge.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
