# Component Specification & Audit: `Panel`

> **Package Slug:** `panel`  
> **Canonical Core Contract:** [`packages/core/src/components/panel.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/panel.types.ts)  
> **Dedicated Styling Module:** _Shared design tokens in `theme.css` / `extended.css`_

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                 | Contract Compliance  |
| :----------- | :----------------------: | :----------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Panel.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Panel.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Panel.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Panel.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                          |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                          |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                          |         N/A          |

## 2. Core Interface & Props Definition

### `BasePanelProps`

| Property      | Type                | Description / Contract Constraints                                                   |
| :------------ | :------------------ | :----------------------------------------------------------------------------------- |
| `header?`     | `string \| THeader` | Header title text or template displayed at the head of the panel.                    |
| `toggleable?` | `boolean`           | Whether the panel can be expanded and collapsed via a toggle trigger. @default false |
| `collapsed?`  | `boolean`           | Controlled collapsed state of the panel. @default false                              |

## 3. Slots & Children Projection

| Slot Name | Frameworks                                                                                    | Purpose                 |
| :-------- | :-------------------------------------------------------------------------------------------- | :---------------------- |
| `header`  | Vue (`<template #header>`), React (`header` prop/children), Svelte (`{#snippet header()}`)    | Content projection area |
| `default` | Vue (`<template #default>`), React (`default` prop/children), Svelte (`{#snippet default()}`) | Content projection area |

## 4. Emits & Event Handlers

Standard native event delegation supported across all framework adapters:

- **React:** `onClick`, `onChange`, `onFocus`, `onBlur`, etc.
- **Vue 3:** `@click`, `@update:modelValue`, `@change`, etc.
- **Svelte 5:** `onclick`, `onchange`, `bind:value` / `bind:checked`.

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-panel`, `.hf-panel`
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
- [x] Cross-adapter parity suite in `tests/parity/panel.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
