# Component Specification & Audit: `Badge`

> **Package Slug:** `badge`  
> **Canonical Core Contract:** [`packages/core/src/components/badge.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/badge.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/badge.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/badge.css)  

## 1. Multi-Framework Adapter Status Matrix

| Adapter | Implementation Available | Primary File | Contract Compliance |
| :--- | :---: | :--- | :---: |
| **React** | ✅ Yes | [`Badge.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Badge.tsx) | Strict Core Contract |
| **Vue 3** | ✅ Yes | [`Badge.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Badge.vue) | Strict Core Contract |
| **Svelte 5** | ✅ Yes | [`Badge.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/Badge.svelte) | Svelte 5 Runes |
| **Solid** | ✅ Yes | [`Badge.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/Badge.tsx) | JSX Component |
| **Astro** | ✅ Yes | [`Badge.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/Badge.astro) | Astro Island |

## 2. Core Interface & Props Definition

### `BaseBadgeProps`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `value?` | `string \| number` | Core standardized component property |
| `severity?` | `SeverityLevel` | Core standardized component property |
| `size?` | `ComponentSize \| "small" \| "large" \| "xlarge"` | Core standardized component property |

## 3. Slots & Children

| Slot Name | Target | Purpose |
| :--- | :--- | :--- |
| `default` | Vue / React (`children` or dedicated prop) | Slot projection area |

## 4. Emits & Event Handlers

Standard native event delegation supported across all framework adapters:
- React: `onClick`, `onChange`, `onFocus`, `onBlur`, etc.
- Vue: `@click`, `@update:modelValue`, `@change`, etc.
- Svelte 5: `onclick`, `onchange`, `bind:value` / `bind:checked`.

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors
- Base classes: `.rk-badge`, `.hf-badge`
- Component stylesheet: [`badge.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/badge.css)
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
