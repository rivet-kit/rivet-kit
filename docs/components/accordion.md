# Component Specification & Audit: `Accordion`

> **Package Slug:** `accordion`  
> **Canonical Core Contract:** [`packages/core/src/components/accordion.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/accordion.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/accordion.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/accordion.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                         | Contract Compliance  |
| :----------- | :----------------------: | :------------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Accordion.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Accordion.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Accordion.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Accordion.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                                  |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                                  |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                                  |         N/A          |

## 2. Core Interface & Props Definition

### `BaseAccordionProps`

| Property    | Type                                 | Description / Contract Constraints                                                              |
| :---------- | :----------------------------------- | :---------------------------------------------------------------------------------------------- |
| `value?`    | `AccordionValue \| AccordionValue[]` | Currently expanded panel value (single string/number or array of values when multiple is true). |
| `multiple?` | `boolean`                            | Whether multiple accordion panels can remain open concurrently. @default false                  |

### `BaseAccordionPanelProps`

| Property    | Type             | Description / Contract Constraints                                               |
| :---------- | :--------------- | :------------------------------------------------------------------------------- |
| `value`     | `AccordionValue` | Unique identifier value matching the root Accordion `value`.                     |
| `disabled?` | `boolean`        | Whether this individual panel is disabled and cannot be expanded. @default false |

### Type Aliases & Unions

| Type Alias       | Definition         |
| :--------------- | :----------------- |
| `AccordionValue` | `string \| number` |

## 3. Slots & Children Projection

| Slot Name | Frameworks                                                                                    | Purpose                 |
| :-------- | :-------------------------------------------------------------------------------------------- | :---------------------- |
| `default` | Vue (`<template #default>`), React (`default` prop/children), Svelte (`{#snippet default()}`) | Content projection area |

## 4. Emits & Event Handlers

| Emit Event                                | Signature / Payload |
| :---------------------------------------- | :------------------ |
| `{ "update:value": [value: AccordionValue | AccordionValue[]    | null] }` | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-accordion`, `.hf-accordion`
- Dedicated stylesheet: [`accordion.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/accordion.css)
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
- [x] Cross-adapter parity suite in `tests/parity/accordion.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
