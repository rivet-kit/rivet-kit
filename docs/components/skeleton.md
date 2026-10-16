# Component Specification & Audit: `Skeleton`

> **Package Slug:** `skeleton`  
> **Canonical Core Contract:** [`packages/core/src/components/skeleton.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/skeleton.types.ts)  
> **Dedicated Styling Module:** _Shared design tokens in `theme.css` / `extended.css`_

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                       | Contract Compliance  |
| :----------- | :----------------------: | :----------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Skeleton.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Skeleton.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Skeleton.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Skeleton.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                                |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                                |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                                |         N/A          |

## 2. Core Interface & Props Definition

### `BaseSkeletonProps`

| Property        | Type                      | Description / Contract Constraints                                                         |
| :-------------- | :------------------------ | :----------------------------------------------------------------------------------------- |
| `shape?`        | `"rectangle" \| "circle"` | Geometric shape of the placeholder element ('rectangle' or 'circle'). @default 'rectangle' |
| `size?`         | `string`                  | Universal sizing dimension applied to both width and height (especially for circles).      |
| `width?`        | `string`                  | CSS width dimension of the skeleton container (e.g. '100%', '4rem'). @default '100%'       |
| `height?`       | `string`                  | CSS height dimension of the skeleton container (e.g. '1rem', '20px'). @default '1rem'      |
| `borderRadius?` | `string`                  | Custom CSS border-radius corner rounding override.                                         |
| `animation?`    | `"wave" \| "none"`        | Shimmer animation pattern ('wave' or 'none'). @default 'wave'                              |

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

- Base classes: `.rk-skeleton`, `.hf-skeleton`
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
- [x] Cross-adapter parity suite in `tests/parity/skeleton.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
