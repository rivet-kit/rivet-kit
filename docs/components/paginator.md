# Component Specification & Audit: `Paginator`

> **Package Slug:** `paginator`  
> **Canonical Core Contract:** [`packages/core/src/components/paginator.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/paginator.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/paginator.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/paginator.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                         | Contract Compliance  |
| :----------- | :----------------------: | :------------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Paginator.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Paginator.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Paginator.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Paginator.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                                  |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                                  |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                                  |         N/A          |

## 2. Core Interface & Props Definition

### `PaginatorPageState`

| Property    | Type     | Description / Contract Constraints                                  |
| :---------- | :------- | :------------------------------------------------------------------ |
| `first`     | `number` | Zero-based index of the first record displayed on the current page. |
| `rows`      | `number` | Number of rows displayed per page.                                  |
| `page`      | `number` | Zero-based index of the current active page.                        |
| `pageCount` | `number` | Total number of pages available given total records and row count.  |

### `BasePaginatorProps`

| Property              | Type       | Description / Contract Constraints                                             |
| :-------------------- | :--------- | :----------------------------------------------------------------------------- |
| `rows?`               | `number`   | Number of rows displayed per page. @default 10                                 |
| `totalRecords?`       | `number`   | Total count of available records across all pages. @default 0                  |
| `first?`              | `number`   | Zero-based index of the first record displayed on the current page. @default 0 |
| `pageLinkSize?`       | `number`   | Number of numeric page link buttons visible in the paginator bar. @default 5   |
| `rowsPerPageOptions?` | `number[]` | Array of integer choices for a rows-per-page dropdown selector.                |
| `prevLabel?`          | `string`   | Accessible aria-label for the Previous Page navigation button.                 |
| `nextLabel?`          | `string`   | Accessible aria-label for the Next Page navigation button.                     |
| `label?`              | `string`   | Accessible ARIA landmark navigation label for the entire paginator.            |

## 3. Slots & Children Projection

- **React:** Standard `children` prop / composite pattern.
- **Vue 3:** Default `<slot />` container.
- **Svelte 5:** `children()` snippet.

## 4. Emits & Event Handlers

| Emit Event                     | Signature / Payload     |
| :----------------------------- | :---------------------- |
| `{ page: [state: PageState] }` | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-paginator`, `.hf-paginator`
- Dedicated stylesheet: [`paginator.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/paginator.css)
- Design Token Variable Mappings:
  - Surface & Background: `var(--color-surface)`, `var(--color-surface-card)`, `var(--color-surface-raised)`
  - Typography: `var(--color-text-primary)`, `var(--color-text-secondary)`, `var(--color-text-muted)`
  - Borders & Outlines: `var(--color-border-default)`, `var(--color-border-subtle)`, `var(--color-border-strong)`
  - Severity Palette: `var(--color-primary)`, `var(--color-success)`, `var(--color-warn)`, `var(--color-danger)`, `var(--color-info)`, `var(--color-contrast)`

## 6. Deep Dive Audit & Defect Tracking

| Audit Area                      |  Status  | Verified Behavior & Notes                                                                        |
| :------------------------------ | :------: | :----------------------------------------------------------------------------------------------- |
| **Dark / Light Mode Switching** | 🟢 Clean | Dynamic CSS variable resolution via `theme.css` and `theme-dark.css`.                            |
| **Internal Padding & Spacing**  | 🟢 Clean | Spacing adheres to token scale (`0.5rem`, `0.75rem`, `1rem`). Optical line heights standardized. |
| **Icon Rendering**              | 🟢 Clean | Integrated with core `HfIcon` and built-in/custom glyph registry.                                |
| **Functional Completeness**     | 🟢 Clean | Passes contract type tests, unit tests, and cross-framework parity tests.                        |

## 7. Hardening Roadmap & Action Items (Wave 8)

- [x] Strict TypeScript contract validation in `@rivet-kit/core`.
- [x] Cross-adapter parity suite in `tests/parity/paginator.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
