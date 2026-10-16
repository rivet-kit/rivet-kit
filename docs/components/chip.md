# Component Specification & Audit: `Chip`

> **Package Slug:** `chip`  
> **Canonical Core Contract:** [`packages/core/src/components/chip.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/chip.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/chip.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/chip.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                               | Contract Compliance  |
| :----------- | :----------------------: | :--------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Chip.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Chip.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Chip.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Chip.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                        |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                        |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                        |         N/A          |

## 2. Core Interface & Props Definition

### `BaseChipProps`

| Property     | Type      | Description / Contract Constraints                                             |
| :----------- | :-------- | :----------------------------------------------------------------------------- |
| `label?`     | `string`  | Text label content displayed inside the chip.                                  |
| `icon?`      | `string`  | Name of an icon glyph to display alongside the label.                          |
| `image?`     | `string`  | Image URL to display as a miniature avatar within the chip.                    |
| `removable?` | `boolean` | Whether the chip includes an interactive removal/close trigger. @default false |

## 3. Slots & Children Projection

| Slot Name | Frameworks                                                                                    | Purpose                 |
| :-------- | :-------------------------------------------------------------------------------------------- | :---------------------- |
| `default` | Vue (`<template #default>`), React (`default` prop/children), Svelte (`{#snippet default()}`) | Content projection area |

## 4. Emits & Event Handlers

| Emit Event              | Signature / Payload     |
| :---------------------- | :---------------------- |
| `{                      |
| remove: [event: Event]; |
| }`                      | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-chip`, `.hf-chip`
- Dedicated stylesheet: [`chip.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/chip.css)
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
- [x] Cross-adapter parity suite in `tests/parity/chip.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
