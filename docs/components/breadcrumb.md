# Component Specification & Audit: `Breadcrumb`

> **Package Slug:** `breadcrumb`  
> **Canonical Core Contract:** [`packages/core/src/components/breadcrumb.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/breadcrumb.types.ts)  
> **Dedicated Styling Module:** _Shared design tokens in `theme.css` / `extended.css`_

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                           | Contract Compliance  |
| :----------- | :----------------------: | :--------------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Breadcrumb.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Breadcrumb.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Breadcrumb.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Breadcrumb.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                                    |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                                    |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                                    |         N/A          |

## 2. Core Interface & Props Definition

### `BaseBreadcrumbItem`

| Property    | Type      | Description / Contract Constraints                                            |
| :---------- | :-------- | :---------------------------------------------------------------------------- |
| `label?`    | `string`  | Text label for this breadcrumb step.                                          |
| `url?`      | `string`  | Destination URL string for standard anchor navigation.                        |
| `route?`    | `string`  | Route name string for framework-specific routers.                             |
| `to?`       | `string`  | Target path string for client-side routing (e.g. vue-router or react-router). |
| `icon?`     | `string`  | Name of an icon glyph to display alongside or instead of the label.           |
| `disabled?` | `boolean` | Whether this individual breadcrumb step is disabled. @default false           |

### `BaseBreadcrumbProps`

| Property | Type                   | Description / Contract Constraints                                          |
| :------- | :--------------------- | :-------------------------------------------------------------------------- |
| `model?` | `BaseBreadcrumbItem[]` | Array of sequential breadcrumb item models representing the page hierarchy. |
| `home?`  | `BaseBreadcrumbItem`   | Optional root home item displayed as the first anchor in the trail.         |

### Type Aliases & Unions

| Type Alias       | Definition           |
| :--------------- | :------------------- |
| `BreadcrumbItem` | `BaseBreadcrumbItem` |

## 3. Slots & Children Projection

- **React:** Standard `children` prop / composite pattern.
- **Vue 3:** Default `<slot />` container.
- **Svelte 5:** `children()` snippet.

## 4. Emits & Event Handlers

Standard native event delegation supported across all framework adapters:

- **React:** `onClick`, `onChange`, `onFocus`, `onBlur`, etc.
- **Vue 3:** `@click`, `@update:modelValue`, `@change`, etc.
- **Svelte 5:** `onclick`, `onchange`, `bind:value` / `bind:checked`.

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-breadcrumb`, `.hf-breadcrumb`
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
- [x] Cross-adapter parity suite in `tests/parity/breadcrumb.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
