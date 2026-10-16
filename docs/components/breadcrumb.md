# Component Specification & Audit: `Breadcrumb`

> **Package Slug:** `breadcrumb`  
> **Canonical Core Contract:** [`packages/core/src/components/breadcrumb.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/breadcrumb.types.ts)  
> **Dedicated Styling Module:** *Shared design tokens in `theme.css` / `extended.css`*  

## 1. Multi-Framework Adapter Status Matrix

| Adapter | Implementation Available | Primary File | Contract Compliance |
| :--- | :---: | :--- | :---: |
| **React** | ✅ Yes | [`Breadcrumb.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Breadcrumb.tsx) | Strict Core Contract |
| **Vue 3** | ✅ Yes | [`Breadcrumb.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Breadcrumb.vue) | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview | N/A | N/A |
| **Solid** | ⏳ Experimental Preview | N/A | N/A |
| **Astro** | ⏳ Experimental Preview | N/A | N/A |

## 2. Core Interface & Props Definition

### `BaseBreadcrumbItem`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `label?` | `string` | Core standardized component property |
| `url?` | `string` | Core standardized component property |
| `route?` | `string` | Core standardized component property |
| `to?` | `string` | Core standardized component property |
| `icon?` | `string` | Core standardized component property |
| `disabled?` | `boolean` | Core standardized component property |

### `BaseBreadcrumbProps`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `model?` | `BaseBreadcrumbItem[]` | Core standardized component property |
| `home?` | `BaseBreadcrumbItem` | Core standardized component property |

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
- Base classes: `.rk-breadcrumb`, `.hf-breadcrumb`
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
