# Component Specification & Audit: `InputNumber`

> **Package Slug:** `input-number`  
> **Canonical Core Contract:** [`packages/core/src/components/input-number.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/input-number.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/input.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/input.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                             | Contract Compliance  |
| :----------- | :----------------------: | :----------------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`InputNumber.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/InputNumber.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`InputNumber.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/InputNumber.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                                      |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                                      |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                                      |         N/A          |

## 2. Core Interface & Props Definition

### `BaseInputNumberProps`

| Property       | Type                           | Description / Contract Constraints                                                                           |
| :------------- | :----------------------------- | :----------------------------------------------------------------------------------------------------------- |
| `min?`         | `number`                       | Minimum permitted numerical value.                                                                           |
| `max?`         | `number`                       | Maximum permitted numerical value.                                                                           |
| `step?`        | `number`                       | Incremental step interval when adjusting value with step buttons or arrow keys. @default 1                   |
| `placeholder?` | `string`                       | Placeholder string shown when the input field is empty.                                                      |
| `disabled?`    | `boolean`                      | Whether the input control is disabled and non-interactive. @default false                                    |
| `size?`        | `"small" \| "large" \| string` | Sizing scale of the number input control.                                                                    |
| `invalid?`     | `boolean`                      | Whether the field is in an invalid state, applying error borders and ARIA invalid attributes. @default false |

## 3. Slots & Children Projection

- **React:** Standard `children` prop / composite pattern.
- **Vue 3:** Default `<slot />` container.
- **Svelte 5:** `children()` snippet.

## 4. Emits & Event Handlers

| Emit Event                            | Signature / Payload     |
| :------------------------------------ | :---------------------- |
| `{                                    |
| "update:modelValue": [value: number]; |
| input: [value: number];               |
| }`                                    | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-input-number`, `.hf-input-number`
- Dedicated stylesheet: [`input.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/input.css)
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
- [x] Cross-adapter parity suite in `tests/parity/input-number.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
