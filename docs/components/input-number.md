# Component Specification & Audit: `InputNumber`

> **Package Slug:** `input-number`  
> **Canonical Core Contract:** [`packages/core/src/components/input-number.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/input-number.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/input.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/input.css)  

## 1. Multi-Framework Adapter Status Matrix

| Adapter | Implementation Available | Primary File | Contract Compliance |
| :--- | :---: | :--- | :---: |
| **React** | ✅ Yes | [`InputNumber.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/InputNumber.tsx) | Strict Core Contract |
| **Vue 3** | ✅ Yes | [`InputNumber.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/InputNumber.vue) | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview | N/A | N/A |
| **Solid** | ⏳ Experimental Preview | N/A | N/A |
| **Astro** | ⏳ Experimental Preview | N/A | N/A |

## 2. Core Interface & Props Definition

### `BaseInputNumberProps`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `min?` | `number` | Core standardized component property |
| `max?` | `number` | Core standardized component property |
| `step?` | `number` | Core standardized component property |
| `placeholder?` | `string` | Core standardized component property |
| `disabled?` | `boolean` | Core standardized component property |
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
  "update:modelValue": [value: number];
  input: [value: number];
}` | Standard DOM / Component event payload |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors
- Base classes: `.rk-input-number`, `.hf-input-number`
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
