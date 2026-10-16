# Component Specification & Audit: `Timeline`

> **Package Slug:** `timeline`  
> **Canonical Core Contract:** [`packages/core/src/components/timeline.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/timeline.types.ts)  
> **Dedicated Styling Module:** *Shared design tokens in `theme.css` / `extended.css`*  

## 1. Multi-Framework Adapter Status Matrix

| Adapter | Implementation Available | Primary File | Contract Compliance |
| :--- | :---: | :--- | :---: |
| **React** | ✅ Yes | [`Timeline.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Timeline.tsx) | Strict Core Contract |
| **Vue 3** | ✅ Yes | [`Timeline.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Timeline.vue) | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview | N/A | N/A |
| **Solid** | ⏳ Experimental Preview | N/A | N/A |
| **Astro** | ⏳ Experimental Preview | N/A | N/A |

## 2. Core Interface & Props Definition

### `BaseTimelineItem`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `status?` | `string` | Core standardized component property |
| `date?` | `string` | Core standardized component property |
| `icon?` | `string` | Core standardized component property |
| `color?` | `string` | Core standardized component property |
| `image?` | `string` | Core standardized component property |
| `[key` | `string]: unknown` | Core standardized component property |

## 3. Slots & Children

| Slot Name | Target | Purpose |
| :--- | :--- | :--- |
| `marker` | Vue / React (`children` or dedicated prop) | Slot projection area |
| `content` | Vue / React (`children` or dedicated prop) | Slot projection area |

## 4. Emits & Event Handlers

Standard native event delegation supported across all framework adapters:
- React: `onClick`, `onChange`, `onFocus`, `onBlur`, etc.
- Vue: `@click`, `@update:modelValue`, `@change`, etc.
- Svelte 5: `onclick`, `onchange`, `bind:value` / `bind:checked`.

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors
- Base classes: `.rk-timeline`, `.hf-timeline`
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
