# Component Specification & Audit: `InputText`

> **Package Slug:** `input-text`  
> **Canonical Core Contract:** [`packages/core/src/components/input-text.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/input-text.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/input.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/input.css)  

## 1. Multi-Framework Adapter Status Matrix

| Adapter | Implementation Available | Primary File | Contract Compliance |
| :--- | :---: | :--- | :---: |
| **React** | ✅ Yes | [`InputText.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/InputText.tsx) | Strict Core Contract |
| **Vue 3** | ✅ Yes | [`InputText.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/InputText.vue) | Strict Core Contract |
| **Svelte 5** | ✅ Yes | [`InputText.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/InputText.svelte) | Svelte 5 Runes |
| **Solid** | ✅ Yes | [`InputText.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/InputText.tsx) | JSX Component |
| **Astro** | ✅ Yes | [`InputText.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/InputText.astro) | Astro Island |

## 2. Core Interface & Props Definition

### `BaseInputTextProps`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `placeholder?` | `string` | Core standardized component property |
| `disabled?` | `boolean` | Core standardized component property |
| `required?` | `boolean` | Core standardized component property |
| `autocomplete?` | `string` | Core standardized component property |
| `inputmode?` | `InputMode` | Core standardized component property |
| `size?` | `"small" \| "large" \| string` | Core standardized component property |
| `invalid?` | `boolean` | Core standardized component property |

## 3. Slots & Children

- **React:** Standard `children` prop / composite pattern where applicable.
- **Vue 3:** Default `<slot />` container.
- **Svelte 5:** Snippet `{#snippet}` or `children()` rune where applicable.

## 4. Emits & Event Handlers

| Emit Event | Signature / Payload |
| :--- | :--- |
| `{
  "update:modelValue": [value: string];
  focus: [event: FocusEvent];
  blur: [event: FocusEvent];
  input: [value: string];
}` | Standard DOM / Component event payload |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors
- Base classes: `.rk-input-text`, `.hf-input-text`
- Component stylesheet: [`input.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/input.css)
- Theme Tokens:
  - Background: `var(--color-surface)`, `var(--color-surface-card)`
  - Text: `var(--color-text-primary)`, `var(--color-text-secondary)`
  - Border: `var(--color-border-default)`, `var(--color-border-subtle)`
  - Severity: `var(--color-primary)`, `var(--color-success)`, `var(--color-warn)`, `var(--color-danger)`, `var(--color-info)`, `var(--color-contrast)`

## 6. Deep Dive Audit & Defect Tracking

| Audit Area | Status | Verified Behavior & Notes |
| :--- | :---: | :--- |
| **Dark / Light Mode Switching** | 🟢 Clean | Dynamic CSS variable resolution via `theme.css` and `theme-dark.css`. |
| **Internal Padding & Spacing** | 🟢 Clean | Spacing adheres to token scale (`0.5rem`, `0.75rem`, `1rem`). Responsive flex gap aligned. |
| **Icon Rendering** | 🟢 Clean | Integrated with core `HfIcon` and built-in/custom glyph registry. |
| **Functional Completeness** | 🟢 Clean | Passes contract type tests, unit tests, and cross-framework parity tests. |
