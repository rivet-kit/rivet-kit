# Component Specification & Audit: `RadioButton`

> **Package Slug:** `radio-button`  
> **Canonical Core Contract:** [`packages/core/src/components/radio-button.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/radio-button.types.ts)  
> **Dedicated Styling Module:** _Shared design tokens in `theme.css` / `extended.css`_

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                             | Contract Compliance  |
| :----------- | :----------------------: | :----------------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`RadioButton.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/RadioButton.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`RadioButton.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/RadioButton.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                                      |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                                      |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                                      |         N/A          |

## 2. Core Interface & Props Definition

### `BaseRadioButtonProps`

| Property    | Type      | Description / Contract Constraints                                       |
| :---------- | :-------- | :----------------------------------------------------------------------- |
| `name?`     | `string`  | Common group name shared by all mutually-exclusive radio buttons.        |
| `value?`    | `TValue`  | Value submitted or bound to form state when selected.                    |
| `disabled?` | `boolean` | Whether the radio option is disabled and non-interactive. @default false |

## 3. Slots & Children Projection

- **React:** Standard `children` prop / composite pattern.
- **Vue 3:** Default `<slot />` container.
- **Svelte 5:** `children()` snippet.

## 4. Emits & Event Handlers

| Emit Event                                  | Signature / Payload     |
| :------------------------------------------ | :---------------------- |
| `{ "update:modelValue": [value: unknown] }` | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-radio-button`, `.hf-radio-button`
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
- [x] Cross-adapter parity suite in `tests/parity/radio-button.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
