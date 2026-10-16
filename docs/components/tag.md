# Component Specification & Audit: `Tag`

> **Package Slug:** `tag`  
> **Canonical Core Contract:** [`packages/core/src/components/tag.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/tag.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/tag.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/tag.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                    | Contract Compliance  |
| :----------- | :----------------------: | :-------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Tag.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Tag.tsx)        | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Tag.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Tag.vue)         | Strict Core Contract |
| **Svelte 5** |          ✅ Yes          | [`Tag.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/Tag.svelte) |    Svelte 5 Runes    |
| **Solid**    |          ✅ Yes          | [`Tag.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/Tag.tsx)        |    JSX Component     |
| **Astro**    |          ✅ Yes          | [`Tag.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/Tag.astro)    |     Astro Island     |

## 2. Core Interface & Props Definition

### `BaseTagProps`

| Property    | Type                | Description / Contract Constraints                             |
| :---------- | :------------------ | :------------------------------------------------------------- |
| `value?`    | `string`            | Text label value rendered inside the tag.                      |
| `severity?` | `ComponentSeverity` | Semantic color theme of the tag indicator. @default 'primary'  |
| `rounded?`  | `boolean`           | Whether the tag corners are fully pill-rounded. @default false |
| `icon?`     | `string`            | Name of an icon glyph displayed alongside the tag value.       |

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

- Base classes: `.rk-tag`, `.hf-tag`
- Dedicated stylesheet: [`tag.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/tag.css)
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
- [x] Cross-adapter parity suite in `tests/parity/tag.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
