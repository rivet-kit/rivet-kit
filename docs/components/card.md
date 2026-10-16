# Component Specification & Audit: `Card`

> **Package Slug:** `card`  
> **Canonical Core Contract:** [`packages/core/src/components/card.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/card.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/card.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/card.css)  

## 1. Multi-Framework Adapter Status Matrix

| Adapter | Implementation Available | Primary File | Contract Compliance |
| :--- | :---: | :--- | :---: |
| **React** | ✅ Yes | [`Card.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Card.tsx) | Strict Core Contract |
| **Vue 3** | ✅ Yes | [`Card.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Card.vue) | Strict Core Contract |
| **Svelte 5** | ✅ Yes | [`Card.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/Card.svelte) | Svelte 5 Runes |
| **Solid** | ✅ Yes | [`Card.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/Card.tsx) | JSX Component |
| **Astro** | ✅ Yes | [`Card.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/Card.astro) | Astro Island |

## 2. Core Interface & Props Definition

*Declared via type alias or utility unions in core contract file.*

## 3. Slots & Children

| Slot Name | Target | Purpose |
| :--- | :--- | :--- |
| `header` | Vue / React (`children` or dedicated prop) | Slot projection area |
| `title` | Vue / React (`children` or dedicated prop) | Slot projection area |
| `subtitle` | Vue / React (`children` or dedicated prop) | Slot projection area |
| `content` | Vue / React (`children` or dedicated prop) | Slot projection area |
| `default` | Vue / React (`children` or dedicated prop) | Slot projection area |
| `footer` | Vue / React (`children` or dedicated prop) | Slot projection area |

## 4. Emits & Event Handlers

Standard native event delegation supported across all framework adapters:
- React: `onClick`, `onChange`, `onFocus`, `onBlur`, etc.
- Vue: `@click`, `@update:modelValue`, `@change`, etc.
- Svelte 5: `onclick`, `onchange`, `bind:value` / `bind:checked`.

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors
- Base classes: `.rk-card`, `.hf-card`
- Component stylesheet: [`card.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/card.css)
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
