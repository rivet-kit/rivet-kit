# Component Specification & Audit: `Avatar`

> **Package Slug:** `avatar`  
> **Canonical Core Contract:** [`packages/core/src/components/avatar.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/avatar.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/avatar.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/avatar.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                          | Contract Compliance  |
| :----------- | :----------------------: | :-------------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Avatar.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Avatar.tsx)        | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Avatar.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Avatar.vue)         | Strict Core Contract |
| **Svelte 5** |          ✅ Yes          | [`Avatar.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/Avatar.svelte) |    Svelte 5 Runes    |
| **Solid**    |          ✅ Yes          | [`Avatar.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/Avatar.tsx)        |    JSX Component     |
| **Astro**    |          ✅ Yes          | [`Avatar.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/Avatar.astro)    |     Astro Island     |

## 2. Core Interface & Props Definition

### `BaseAvatarProps`

| Property | Type                                        | Description / Contract Constraints                                             |
| :------- | :------------------------------------------ | :----------------------------------------------------------------------------- |
| `label?` | `string`                                    | Text initials or letter rendered when no image is supplied.                    |
| `icon?`  | `string`                                    | Name of an icon glyph to display inside the avatar container.                  |
| `image?` | `string`                                    | URL address of an image to render inside the avatar container.                 |
| `size?`  | `"normal" \| "large" \| "xlarge" \| string` | Sizing scale of the avatar. @default 'normal'                                  |
| `shape?` | `"square" \| "circle"`                      | Geometric border shape of the avatar ('square' or 'circle'). @default 'square' |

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

- Base classes: `.rk-avatar`, `.hf-avatar`
- Dedicated stylesheet: [`avatar.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/avatar.css)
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
- [x] Cross-adapter parity suite in `tests/parity/avatar.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
