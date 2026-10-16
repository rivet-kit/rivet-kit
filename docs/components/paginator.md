# Component Specification & Audit: `Paginator`

> **Package Slug:** `paginator`  
> **Canonical Core Contract:** [`packages/core/src/components/paginator.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/paginator.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/paginator.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/paginator.css)  

## 1. Multi-Framework Adapter Status Matrix

| Adapter | Implementation Available | Primary File | Contract Compliance |
| :--- | :---: | :--- | :---: |
| **React** | ✅ Yes | [`Paginator.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Paginator.tsx) | Strict Core Contract |
| **Vue 3** | ✅ Yes | [`Paginator.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Paginator.vue) | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview | N/A | N/A |
| **Solid** | ⏳ Experimental Preview | N/A | N/A |
| **Astro** | ⏳ Experimental Preview | N/A | N/A |

## 2. Core Interface & Props Definition

### `PaginatorPageState`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `first` | `number` | Core standardized component property |
| `rows` | `number` | Core standardized component property |
| `page` | `number` | Core standardized component property |
| `pageCount` | `number` | Core standardized component property |

### `BasePaginatorProps`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `rows?` | `number` | Core standardized component property |
| `totalRecords?` | `number` | Core standardized component property |
| `first?` | `number` | Core standardized component property |
| `pageLinkSize?` | `number` | Core standardized component property |
| `rowsPerPageOptions?` | `number[]` | Core standardized component property |
| `prevLabel?` | `string` | Core standardized component property |
| `nextLabel?` | `string` | Core standardized component property |
| `label?` | `string` | Core standardized component property |

## 3. Slots & Children

- **React:** Standard `children` prop / composite pattern where applicable.
- **Vue 3:** Default `<slot />` container.
- **Svelte 5:** Snippet `{#snippet}` or `children()` rune where applicable.

## 4. Emits & Event Handlers

| Emit Event | Signature / Payload |
| :--- | :--- |
| `{ page: [state: PageState] }` | Standard DOM / Component event payload |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors
- Base classes: `.rk-paginator`, `.hf-paginator`
- Component stylesheet: [`paginator.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/paginator.css)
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
