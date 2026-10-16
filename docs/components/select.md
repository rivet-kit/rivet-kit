# Component Specification & Audit: `Select`

> **Package Slug:** `select`  
> **Canonical Core Contract:** [`packages/core/src/components/select.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/select.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/select.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/select.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                   | Contract Compliance  |
| :----------- | :----------------------: | :------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Select.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Select.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Select.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Select.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                            |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                            |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                            |         N/A          |

## 2. Core Interface & Props Definition

### `BaseSelectOption`

| Property    | Type               | Description / Contract Constraints                                            |
| :---------- | :----------------- | :---------------------------------------------------------------------------- |
| `label`     | `string`           | User-facing label text rendered for this option.                              |
| `value`     | `TValue`           | Value submitted or bound to form state when selected.                         |
| `disabled?` | `boolean`          | Whether this individual option is disabled and non-selectable. @default false |
| `[key`      | `string]: unknown` | Core standardized component contract property.                                |

### `BaseSelectProps`

| Property             | Type                           | Description / Contract Constraints                                                         |
| :------------------- | :----------------------------- | :----------------------------------------------------------------------------------------- |
| `options?`           | `TOption[]`                    | Array of selectable options or primitive values.                                           |
| `optionLabel?`       | `string`                       | Property name to use as label when options are complex objects. @default 'label'           |
| `optionValue?`       | `string`                       | Property name to use as value when options are complex objects. @default 'value'           |
| `placeholder?`       | `string`                       | Default placeholder text displayed when no option has been chosen.                         |
| `disabled?`          | `boolean`                      | Whether the select component is disabled and non-interactive. @default false               |
| `filter?`            | `boolean`                      | Whether to display an inline search filter input inside the dropdown panel. @default false |
| `filterPlaceholder?` | `string`                       | Placeholder string displayed in the search filter input.                                   |
| `size?`              | `"small" \| "large" \| string` | Sizing scale of the select element.                                                        |
| `invalid?`           | `boolean`                      | Whether the select component is in an invalid error state. @default false                  |

### Type Aliases & Unions

| Type Alias     | Definition                 |
| :------------- | :------------------------- |
| `SelectOption` | `BaseSelectOption<TValue>` |

## 3. Slots & Children Projection

- **React:** Standard `children` prop / composite pattern.
- **Vue 3:** Default `<slot />` container.
- **Svelte 5:** `children()` snippet.

## 4. Emits & Event Handlers

| Emit Event                          | Signature / Payload |
| :---------------------------------- | :------------------ |
| `{                                  |
| "update:modelValue": [value: string | number              | null | Array<string | number` | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-select`, `.hf-select`
- Dedicated stylesheet: [`select.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/select.css)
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
- [x] Cross-adapter parity suite in `tests/parity/select.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
