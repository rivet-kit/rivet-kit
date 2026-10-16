# Component Specification & Audit: `Checkbox`

> **Package Slug:** `checkbox`  
> **Canonical Core Contract:** [`packages/core/src/components/checkbox.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/checkbox.types.ts)  
> **Dedicated Styling Module:** _Shared design tokens in `theme.css` / `extended.css`_

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                              | Contract Compliance  |
| :----------- | :----------------------: | :------------------------------------------------------------------------------------------------------------------------ | :------------------: |
| **React**    |          ✅ Yes          | [`Checkbox.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Checkbox.tsx)        | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Checkbox.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Checkbox.vue)         | Strict Core Contract |
| **Svelte 5** |          ✅ Yes          | [`Checkbox.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/Checkbox.svelte) |    Svelte 5 Runes    |
| **Solid**    |          ✅ Yes          | [`Checkbox.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/Checkbox.tsx)        |    JSX Component     |
| **Astro**    |          ✅ Yes          | [`Checkbox.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/Checkbox.astro)    |     Astro Island     |

## 2. Core Interface & Props Definition

### `BaseCheckboxProps`

| Property    | Type      | Description / Contract Constraints                                                                |
| :---------- | :-------- | :------------------------------------------------------------------------------------------------ |
| `binary?`   | `boolean` | Whether to treat the checkbox as binary boolean toggle rather than an array member. @default true |
| `disabled?` | `boolean` | Whether the checkbox input is disabled and non-interactive. @default false                        |
| `name?`     | `string`  | Form control name submitted when part of a native form.                                           |
| `required?` | `boolean` | Whether user input is required for form submission. @default false                                |

## 3. Slots & Children Projection

- **React:** Standard `children` prop / composite pattern.
- **Vue 3:** Default `<slot />` container.
- **Svelte 5:** `children()` snippet.

## 4. Emits & Event Handlers

| Emit Event                           | Signature / Payload     |
| :----------------------------------- | :---------------------- |
| `{                                   |
| "update:modelValue": [value: boolean | CheckboxValue[]];       |
| blur: [event: FocusEvent];           |
| }`                                   | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-checkbox`, `.hf-checkbox`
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
- [x] Cross-adapter parity suite in `tests/parity/checkbox.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
