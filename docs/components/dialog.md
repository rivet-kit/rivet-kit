# Component Specification & Audit: `Dialog`

> **Package Slug:** `dialog`  
> **Canonical Core Contract:** [`packages/core/src/components/dialog.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/dialog.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/dialog.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/dialog.css)  

## 1. Multi-Framework Adapter Status Matrix

| Adapter | Implementation Available | Primary File | Contract Compliance |
| :--- | :---: | :--- | :---: |
| **React** | ✅ Yes | [`Dialog.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Dialog.tsx) | Strict Core Contract |
| **Vue 3** | ✅ Yes | [`Dialog.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Dialog.vue) | Strict Core Contract |
| **Svelte 5** | ✅ Yes | [`Dialog.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/Dialog.svelte) | Svelte 5 Runes |
| **Solid** | ✅ Yes | [`Dialog.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/Dialog.tsx) | JSX Component |
| **Astro** | ✅ Yes | [`Dialog.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/Dialog.astro) | Astro Island |

## 2. Core Interface & Props Definition

*Declared via type alias or utility unions in core contract file.*

## 3. Slots & Children

| Slot Name | Target | Purpose |
| :--- | :--- | :--- |
| `default` | Vue / React (`children` or dedicated prop) | Slot projection area |
| `footer` | Vue / React (`children` or dedicated prop) | Slot projection area |

## 4. Emits & Event Handlers

| Emit Event | Signature / Payload |
| :--- | :--- |
| `{ "update:visible": [value: boolean] }` | Standard DOM / Component event payload |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors
- Base classes: `.rk-dialog`, `.hf-dialog`
- Component stylesheet: [`dialog.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/dialog.css)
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
