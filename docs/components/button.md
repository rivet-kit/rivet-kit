# Component Specification & Audit: `Button`

> **Package Slug:** `button`  
> **Canonical Core Contract:** [`packages/core/src/components/button.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/button.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/button.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/button.css)  

## 1. Multi-Framework Adapter Status Matrix

| Adapter | Implementation Available | Primary File | Contract Compliance |
| :--- | :---: | :--- | :---: |
| **React** | ✅ Yes | [`Button.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Button.tsx) | Strict Core Contract |
| **Vue 3** | ✅ Yes | [`Button.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Button.vue) | Strict Core Contract |
| **Svelte 5** | ✅ Yes | [`Button.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/Button.svelte) | Svelte 5 Runes |
| **Solid** | ✅ Yes | [`Button.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/Button.tsx) | JSX Component |
| **Astro** | ✅ Yes | [`Button.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/Button.astro) | Astro Island |

## 2. Core Interface & Props Definition

### `BaseButtonProps`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `label?` | `string` | Core standardized component property |
| `type?` | `ButtonType` | Core standardized component property |
| `disabled?` | `boolean` | Core standardized component property |
| `variant?` | `ButtonVariant` | Core standardized component property |
| `severity?` | `ButtonSeverity` | Core standardized component property |
| `size?` | `ButtonSize` | Core standardized component property |
| `rounded?` | `boolean` | Core standardized component property |
| `text?` | `boolean` | Core standardized component property |
| `icon?` | `string` | Core standardized component property |
| `loading?` | `boolean` | Core standardized component property |

## 3. Slots & Children

| Slot Name | Target | Purpose |
| :--- | :--- | :--- |
| `default` | Vue / React (`children` or dedicated prop) | Slot projection area |

## 4. Emits & Event Handlers

| Emit Event | Signature / Payload |
| :--- | :--- |
| `{ click: [event: MouseEvent] }` | Standard DOM / Component event payload |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors
- Base classes: `.rk-button`, `.hf-button`
- Component stylesheet: [`button.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/button.css)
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
