# Component Specification & Audit: `StatsCard`

> **Package Slug:** `stats-card`  
> **Canonical Core Contract:** [`packages/core/src/components/stats-card.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/stats-card.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/stats-card.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/stats-card.css)  

## 1. Multi-Framework Adapter Status Matrix

| Adapter | Implementation Available | Primary File | Contract Compliance |
| :--- | :---: | :--- | :---: |
| **React** | ✅ Yes | [`StatsCard.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/StatsCard.tsx) | Strict Core Contract |
| **Vue 3** | ✅ Yes | [`StatsCard.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/StatsCard.vue) | Strict Core Contract |
| **Svelte 5** | ✅ Yes | [`StatsCard.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/StatsCard.svelte) | Svelte 5 Runes |
| **Solid** | ✅ Yes | [`StatsCard.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/StatsCard.tsx) | JSX Component |
| **Astro** | ✅ Yes | [`StatsCard.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/StatsCard.astro) | Astro Island |

## 2. Core Interface & Props Definition

### `BaseStatsCardProps`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `label` | `string` | Core standardized component property |
| `value` | `number \| string` | Core standardized component property |
| `icon?` | `string` | Core standardized component property |
| `color?` | `"default" \| "green" \| "amber" \| "red"` | Core standardized component property |
| `highlight?` | `boolean` | Core standardized component property |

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
- Base classes: `.rk-stats-card`, `.hf-stats-card`
- Component stylesheet: [`stats-card.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/stats-card.css)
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
