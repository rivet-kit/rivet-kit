# Component Specification & Audit: `Menu`

> **Package Slug:** `menu`  
> **Canonical Core Contract:** [`packages/core/src/components/menu.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/menu.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/menu.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/menu.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                               | Contract Compliance  |
| :----------- | :----------------------: | :--------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Menu.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Menu.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Menu.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Menu.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                        |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                        |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                        |         N/A          |

## 2. Core Interface & Props Definition

### `MenuItemCommandEvent`

| Property         | Type      | Description / Contract Constraints                                |
| :--------------- | :-------- | :---------------------------------------------------------------- |
| `originalEvent?` | `unknown` | Original mouse or keyboard event that triggered the menu command. |
| `item?`          | `TItem`   | The menu item data object that was selected.                      |

### `BaseMenuItem`

| Property     | Type                                     | Description / Contract Constraints                                                              |
| :----------- | :--------------------------------------- | :---------------------------------------------------------------------------------------------- |
| `label?`     | `string`                                 | Text label displayed for the menu entry.                                                        |
| `icon?`      | `string`                                 | Name of an icon glyph displayed next to the label.                                              |
| `url?`       | `string`                                 | External destination URL for anchor navigation.                                                 |
| `to?`        | `string`                                 | Target path for client-side routing.                                                            |
| `command?`   | `(event?: MenuItemCommandEvent) => void` | Callback function invoked when the menu item is clicked or activated with Enter/Space.          |
| `disabled?`  | `boolean`                                | Whether the menu item is disabled and non-selectable. @default false                            |
| `separator?` | `boolean`                                | Whether to render this item as a divider line rather than an interactive option. @default false |
| `items?`     | `BaseMenuItem[]`                         | Array of child menu items for nested sub-menus.                                                 |

### `BaseMenuProps`

| Property | Type             | Description / Contract Constraints                                                                                |
| :------- | :--------------- | :---------------------------------------------------------------------------------------------------------------- |
| `model?` | `BaseMenuItem[]` | Hierarchical list of menu items to render.                                                                        |
| `popup?` | `boolean`        | Whether the menu acts as a floating popup anchored to a target trigger rather than an inline list. @default false |

### Type Aliases & Unions

| Type Alias | Definition     |
| :--------- | :------------- |
| `MenuItem` | `BaseMenuItem` |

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

- Base classes: `.rk-menu`, `.hf-menu`
- Dedicated stylesheet: [`menu.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/menu.css)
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
- [x] Cross-adapter parity suite in `tests/parity/menu.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
