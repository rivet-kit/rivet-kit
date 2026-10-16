# Component Specification & Audit: `HfIcon`

> **Package Slug:** `hf-icon`  
> **Canonical Core Contract:** [`packages/core/src/components/hf-icon.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/hf-icon.types.ts)  
> **Dedicated Styling Module:** *Shared design tokens in `theme.css` / `extended.css`*  

## 1. Multi-Framework Adapter Status Matrix

| Adapter | Implementation Available | Primary File | Contract Compliance |
| :--- | :---: | :--- | :---: |
| **React** | ✅ Yes | [`HfIcon.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/HfIcon.tsx) | Strict Core Contract |
| **Vue 3** | ✅ Yes | [`HfIcon.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/HfIcon.vue) | Strict Core Contract |
| **Svelte 5** | ✅ Yes | [`HfIcon.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/HfIcon.svelte) | Svelte 5 Runes |
| **Solid** | ✅ Yes | [`HfIcon.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/HfIcon.tsx) | JSX Component |
| **Astro** | ✅ Yes | [`HfIcon.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/HfIcon.astro) | Astro Island |

## 2. Core Interface & Props Definition

### `BaseHfIconProps`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `name?` | `IconName \| string` | Core standardized component property |
| `token?` | `IconToken` | Core standardized component property |
| `path?` | `string` | Core standardized component property |
| `paths?` | `string[]` | Core standardized component property |
| `viewBox?` | `string` | Core standardized component property |
| `size?` | `string \| number` | Core standardized component property |
| `stroke?` | `string` | Core standardized component property |
| `strokeWidth?` | `number \| string` | Core standardized component property |
| `decorative?` | `boolean` | Core standardized component property |
| `ariaLabel?` | `string` | Core standardized component property |
| `className?` | `string` | Core standardized component property |
| `class?` | `string` | Core standardized component property |

## 3. Slots & Children

- **React:** Standard `children` prop / composite pattern where applicable.
- **Vue 3:** Default `<slot />` container.
- **Svelte 5:** Snippet `{#snippet}` or `children()` rune where applicable.

## 4. Emits & Event Handlers

Standard native event delegation supported across all framework adapters:
- React: `onClick`, `onChange`, `onFocus`, `onBlur`, etc.
- Vue: `@click`, `@update:modelValue`, `@change`, etc.
- Svelte 5: `onclick`, `onchange`, `bind:value` / `bind:checked`.

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors
- Base classes: `.rk-hf-icon`, `.hf-hf-icon`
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
