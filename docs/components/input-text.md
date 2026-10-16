# Component Specification & Audit: `InputText`

> **Package Slug:** `input-text`  
> **Canonical Core Contract:** [`packages/core/src/components/input-text.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/input-text.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/input.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/input.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                                | Contract Compliance  |
| :----------- | :----------------------: | :-------------------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`InputText.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/InputText.tsx)        | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`InputText.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/InputText.vue)         | Strict Core Contract |
| **Svelte 5** |          ✅ Yes          | [`InputText.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/InputText.svelte) |    Svelte 5 Runes    |
| **Solid**    |          ✅ Yes          | [`InputText.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/InputText.tsx)        |    JSX Component     |
| **Astro**    |          ✅ Yes          | [`InputText.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/InputText.astro)    |     Astro Island     |

## 2. Core Interface & Props Definition

### `BaseInputTextProps`

| Property        | Type                           | Description / Contract Constraints                                                                           |
| :-------------- | :----------------------------- | :----------------------------------------------------------------------------------------------------------- |
| `placeholder?`  | `string`                       | Placeholder text shown when the input is empty.                                                              |
| `disabled?`     | `boolean`                      | Whether the input is disabled and non-interactive. @default false                                            |
| `required?`     | `boolean`                      | Whether user input is required for form submission. @default false                                           |
| `autocomplete?` | `string`                       | Browser autofill hint string.                                                                                |
| `inputmode?`    | `InputMode`                    | Virtual keyboard layout hint for mobile devices.                                                             |
| `size?`         | `"small" \| "large" \| string` | Size scale of the input field ('small', 'large').                                                            |
| `invalid?`      | `boolean`                      | Whether the field is in an invalid state, applying error borders and ARIA invalid attributes. @default false |

### Type Aliases & Unions

| Type Alias   | Definition |
| :----------- | :--------- |
| `InputMode`  | `\| "none" |
| \| "text"    |
| \| "tel"     |
| \| "url"     |
| \| "email"   |
| \| "numeric" |
| \| "decimal" |
| \| "search"` |

## 3. Slots & Children Projection

- **React:** Standard `children` prop / composite pattern.
- **Vue 3:** Default `<slot />` container.
- **Svelte 5:** `children()` snippet.

## 4. Emits & Event Handlers

| Emit Event                            | Signature / Payload     |
| :------------------------------------ | :---------------------- |
| `{                                    |
| "update:modelValue": [value: string]; |
| focus: [event: FocusEvent];           |
| blur: [event: FocusEvent];            |
| input: [value: string];               |
| }`                                    | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-input-text`, `.hf-input-text`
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
- [x] Cross-adapter parity suite in `tests/parity/input-text.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
