# Component Specification & Audit: `AppNavbar`

> **Package Slug:** `app-navbar`  
> **Canonical Core Contract:** [`packages/core/src/components/app-navbar.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/app-navbar.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/navbar.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/navbar.css)  

## 1. Multi-Framework Adapter Status Matrix

| Adapter | Implementation Available | Primary File | Contract Compliance |
| :--- | :---: | :--- | :---: |
| **React** | ✅ Yes | [`AppNavbar.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/AppNavbar.tsx) | Strict Core Contract |
| **Vue 3** | ✅ Yes | [`AppNavbar.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/AppNavbar.vue) | Strict Core Contract |
| **Svelte 5** | ✅ Yes | [`AppNavbar.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/AppNavbar.svelte) | Svelte 5 Runes |
| **Solid** | ✅ Yes | [`AppNavbar.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/AppNavbar.tsx) | JSX Component |
| **Astro** | ✅ Yes | [`AppNavbar.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/AppNavbar.astro) | Astro Island |

## 2. Core Interface & Props Definition

### `AppNavbarLink`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `label` | `string` | Core standardized component property |
| `to?` | `string` | Core standardized component property |
| `href?` | `string` | Core standardized component property |
| `active?` | `boolean` | Core standardized component property |

### `AppNavbarLocaleOption`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `label` | `string` | Core standardized component property |
| `value` | `string` | Core standardized component property |
| `[key` | `string]: unknown` | Core standardized component property |

### `BaseAppNavbarProps`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `homeTo` | `string` | Core standardized component property |
| `links?` | `AppNavbarLink[]` | Core standardized component property |
| `locale` | `string` | Core standardized component property |
| `localeOptions` | `AppNavbarLocaleOption[]` | Core standardized component property |
| `localeAriaLabel` | `string` | Core standardized component property |
| `themeIcon` | `string` | Core standardized component property |
| `themeLabel` | `string` | Core standardized component property |
| `brandName?` | `string` | Core standardized component property |
| `logoSrc?` | `string` | Core standardized component property |
| `menuOpenLabel` | `string` | Core standardized component property |
| `menuCloseLabel` | `string` | Core standardized component property |
| `compactMobile?` | `boolean` | Core standardized component property |

## 3. Slots & Children

| Slot Name | Target | Purpose |
| :--- | :--- | :--- |
| `leading` | Vue / React (`children` or dedicated prop) | Slot projection area |
| `logo` | Vue / React (`children` or dedicated prop) | Slot projection area |
| `actions` | Vue / React (`children` or dedicated prop) | Slot projection area |
| `drawer-actions` | Vue / React (`children` or dedicated prop) | Slot projection area |

## 4. Emits & Event Handlers

| Emit Event | Signature / Payload |
| :--- | :--- |
| `{
  "update:locale": [value: string];
  "toggle-theme": [];
}` | Standard DOM / Component event payload |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors
- Base classes: `.rk-app-navbar`, `.hf-app-navbar`
- Component stylesheet: [`navbar.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/navbar.css)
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
