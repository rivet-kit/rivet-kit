# Component Specification & Audit: `Multiselect`

> **Package Slug:** `multiselect`  
> **Canonical Core Contract:** [`packages/core/src/components/multiselect.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/multiselect.types.ts)  
> **Dedicated Styling Module:** _Shared design tokens in `theme.css` / `extended.css`_

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                             | Contract Compliance  |
| :----------- | :----------------------: | :----------------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Multiselect.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Multiselect.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Multiselect.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Multiselect.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                                      |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                                      |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                                      |         N/A          |

## 2. Core Interface & Props Definition

### `BaseMultiSelectProps`

| Property              | Type                           | Description / Contract Constraints                                                                 |
| :-------------------- | :----------------------------- | :------------------------------------------------------------------------------------------------- |
| `options?`            | `TOption[]`                    | Array of selectable options or primitive values.                                                   |
| `optionLabel?`        | `string`                       | Property name to use as label when options are complex objects. @default 'label'                   |
| `optionValue?`        | `string`                       | Property name to use as value when options are complex objects. @default 'value'                   |
| `placeholder?`        | `string`                       | Placeholder string displayed when no selections have been made.                                    |
| `disabled?`           | `boolean`                      | Whether the multi-select input is disabled and non-interactive. @default false                     |
| `filter?`             | `boolean`                      | Whether to display an inline search filter input inside the dropdown panel. @default false         |
| `filterPlaceholder?`  | `string`                       | Placeholder string displayed in the search filter input.                                           |
| `maxSelectedLabels?`  | `number`                       | Maximum count of selected item labels to display as text before summarizing. @default 3            |
| `selectedItemsLabel?` | `string`                       | Label format string used when selected items exceed maxSelectedLabels (e.g. '{0} items selected'). |
| `size?`               | `"small" \| "large" \| string` | Sizing scale of the multi-select control.                                                          |
| `invalid?`            | `boolean`                      | Whether the multi-select is in an invalid error state. @default false                              |

## 3. Slots & Children Projection

- **React:** Standard `children` prop / composite pattern.
- **Vue 3:** Default `<slot />` container.
- **Svelte 5:** `children()` snippet.

## 4. Emits & Event Handlers

| Emit Event                               | Signature / Payload     |
| :--------------------------------------- | :---------------------- |
| `{                                       |
| "update:modelValue": [value: unknown[]]; |
| "selection-changed": [value: unknown[]]; |
| }`                                       | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-multiselect`, `.hf-multiselect`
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
- [x] Cross-adapter parity suite in `tests/parity/multiselect.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
