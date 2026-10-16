# Component Specification & Audit: `Password`

> **Package Slug:** `password`  
> **Canonical Core Contract:** [`packages/core/src/components/password.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/password.types.ts)  
> **Dedicated Styling Module:** _Shared design tokens in `theme.css` / `extended.css`_

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                       | Contract Compliance  |
| :----------- | :----------------------: | :----------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Password.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Password.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Password.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Password.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                                |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                                |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                                |         N/A          |

## 2. Core Interface & Props Definition

### `BasePasswordProps`

| Property       | Type      | Description / Contract Constraints                                                                 |
| :------------- | :-------- | :------------------------------------------------------------------------------------------------- |
| `feedback?`    | `boolean` | Whether to display a password strength estimation meter or feedback popup. @default false          |
| `toggleMask?`  | `boolean` | Whether to render an interactive eye icon button to toggle password mask visibility. @default true |
| `placeholder?` | `string`  | Placeholder string shown when input is empty.                                                      |
| `disabled?`    | `boolean` | Whether the password input is disabled. @default false                                             |
| `required?`    | `boolean` | Whether user input is required for form submission. @default false                                 |
| `invalid?`     | `boolean` | Whether the password field is in an invalid error state. @default false                            |

## 3. Slots & Children Projection

- **React:** Standard `children` prop / composite pattern.
- **Vue 3:** Default `<slot />` container.
- **Svelte 5:** `children()` snippet.

## 4. Emits & Event Handlers

| Emit Event                            | Signature / Payload     |
| :------------------------------------ | :---------------------- |
| `{                                    |
| "update:modelValue": [value: string]; |
| }`                                    | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-password`, `.hf-password`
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
- [x] Cross-adapter parity suite in `tests/parity/password.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
