# Component Specification & Audit: `HfIcon`

> **Package Slug:** `hf-icon`  
> **Canonical Core Contract:** [`packages/core/src/components/hf-icon.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/hf-icon.types.ts)  
> **Dedicated Styling Module:** _Shared design tokens in `theme.css` / `extended.css`_

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                          | Contract Compliance  |
| :----------- | :----------------------: | :-------------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`HfIcon.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/HfIcon.tsx)        | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`HfIcon.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/HfIcon.vue)         | Strict Core Contract |
| **Svelte 5** |          ✅ Yes          | [`HfIcon.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/HfIcon.svelte) |    Svelte 5 Runes    |
| **Solid**    |          ✅ Yes          | [`HfIcon.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/HfIcon.tsx)        |    JSX Component     |
| **Astro**    |          ✅ Yes          | [`HfIcon.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/HfIcon.astro)    |     Astro Island     |

## 2. Core Interface & Props Definition

### `BaseHfIconProps`

| Property       | Type                 | Description / Contract Constraints                                                 |
| :------------- | :------------------- | :--------------------------------------------------------------------------------- |
| `name?`        | `IconName \| string` | Name of an icon glyph in the registered catalog (e.g. 'check', 'close', 'search'). |
| `token?`       | `IconToken`          | Design token identifier mapping to an icon definition.                             |
| `path?`        | `string`             | Raw SVG path string `d` attribute.                                                 |
| `paths?`       | `string[]`           | Array of SVG path strings for multi-path icon glyphs.                              |
| `viewBox?`     | `string`             | SVG viewBox attribute defining the internal coordinate space. @default '0 0 24 24' |
| `size?`        | `string \| number`   | Pixel dimensions or CSS size of the icon (width and height). @default '1rem'       |
| `stroke?`      | `string`             | SVG stroke color value.                                                            |
| `strokeWidth?` | `number \| string`   | SVG stroke width thickness.                                                        |
| `decorative?`  | `boolean`            | Whether the icon is purely decorative, applying aria-hidden='true'. @default true  |
| `ariaLabel?`   | `string`             | Accessible text label applied when decorative is false.                            |
| `className?`   | `string`             | CSS class name applied to the SVG element.                                         |
| `class?`       | `string`             | Alias for className (Vue).                                                         |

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

- Base classes: `.rk-hf-icon`, `.hf-hf-icon`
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
- [x] Cross-adapter parity suite in `tests/parity/hf-icon.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
