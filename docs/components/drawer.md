# Component Specification & Audit: `Drawer`

> **Package Slug:** `drawer`  
> **Canonical Core Contract:** [`packages/core/src/components/drawer.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/drawer.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/drawer.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/drawer.css)  

## 1. Multi-Framework Adapter Status Matrix

| Adapter | Implementation Available | Primary File | Contract Compliance |
| :--- | :---: | :--- | :---: |
| **React** | ✅ Yes | [`Drawer.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Drawer.tsx) | Strict Core Contract |
| **Vue 3** | ✅ Yes | [`Drawer.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Drawer.vue) | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview | N/A | N/A |
| **Solid** | ⏳ Experimental Preview | N/A | N/A |
| **Astro** | ⏳ Experimental Preview | N/A | N/A |

## 2. Core Interface & Props Definition

*Declared via type alias or utility unions in core contract file.*

## 3. Slots & Children

| Slot Name | Target | Purpose |
| :--- | :--- | :--- |
| `header` | Vue / React (`children` or dedicated prop) | Slot projection area |
| `default` | Vue / React (`children` or dedicated prop) | Slot projection area |

## 4. Emits & Event Handlers

| Emit Event | Signature / Payload |
| :--- | :--- |
| `{ "update:visible": [value: boolean] }` | Standard DOM / Component event payload |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors
- Base classes: `.rk-drawer`, `.hf-drawer`
- Component stylesheet: [`drawer.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/drawer.css)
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
