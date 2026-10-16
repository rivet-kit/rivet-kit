# Component Specification & Audit: `Tabs`

> **Package Slug:** `tabs`  
> **Canonical Core Contract:** [`packages/core/src/components/tabs.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/tabs.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/tabs.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/tabs.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                               | Contract Compliance  |
| :----------- | :----------------------: | :--------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Tabs.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Tabs.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Tabs.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Tabs.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                        |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                        |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                        |         N/A          |

## 2. Core Interface & Props Definition

### `BaseTabsProps`

| Property        | Type       | Description / Contract Constraints                         |
| :-------------- | :--------- | :--------------------------------------------------------- |
| `value?`        | `TabValue` | Controlled active tab identifier value (React).            |
| `modelValue?`   | `TabValue` | Two-way bound active tab identifier value (Vue `v-model`). |
| `defaultValue?` | `TabValue` | Initial uncontrolled default active tab identifier.        |

### `BaseTabProps`

| Property    | Type       | Description / Contract Constraints                                    |
| :---------- | :--------- | :-------------------------------------------------------------------- |
| `value`     | `TabValue` | Identifier value corresponding to the matching TabPanel.              |
| `disabled?` | `boolean`  | Whether the tab button is disabled and non-selectable. @default false |

### `BaseTabListProps`

| Property | Type       | Description / Contract Constraints                                                                                                                               |
| :------- | :--------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`  | `TabValue` | Container wrapper for all TabPanel panes. Individual tab content region with ARIA role='tabpanel'. Identifier value corresponding to the activating Tab trigger. |

### Type Aliases & Unions

| Type Alias | Definition         |
| :--------- | :----------------- |
| `TabValue` | `string \| number` |

## 3. Slots & Children Projection

| Slot Name | Frameworks                                                                                    | Purpose                 |
| :-------- | :-------------------------------------------------------------------------------------------- | :---------------------- |
| `default` | Vue (`<template #default>`), React (`default` prop/children), Svelte (`{#snippet default()}`) | Content projection area |

## 4. Emits & Event Handlers

| Emit Event                              | Signature / Payload     |
| :-------------------------------------- | :---------------------- |
| `{                                      |
| "update:value": [value: TabValue];      |
| "update:modelValue": [value: TabValue]; |
| }`                                      | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-tabs`, `.hf-tabs`
- Dedicated stylesheet: [`tabs.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/tabs.css)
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
- [x] Cross-adapter parity suite in `tests/parity/tabs.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
