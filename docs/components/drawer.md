# Component Specification & Audit: `Drawer`

> **Package Slug:** `drawer`  
> **Canonical Core Contract:** [`packages/core/src/components/drawer.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/drawer.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/drawer.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/drawer.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                   | Contract Compliance  |
| :----------- | :----------------------: | :------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Drawer.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Drawer.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Drawer.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Drawer.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                            |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                            |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                            |         N/A          |

## 2. Core Interface & Props Definition

### `BaseDrawerProps`

| Property           | Type                                     | Description / Contract Constraints                                                           |
| :----------------- | :--------------------------------------- | :------------------------------------------------------------------------------------------- |
| `visible?`         | `boolean`                                | Whether the drawer panel is currently open and visible. @default false                       |
| `position?`        | `"left" \| "right" \| "top" \| "bottom"` | Edge of the viewport where the drawer anchors and slides in from. @default 'left'            |
| `modal?`           | `boolean`                                | Whether to display a dimming backdrop overlay behind the drawer. @default true               |
| `header?`          | `string \| THeader`                      | Header title or custom content rendered at the top of the drawer.                            |
| `dismissableMask?` | `boolean`                                | Whether clicking the backdrop mask dismisses the drawer. @default true                       |
| `closeOnEscape?`   | `boolean`                                | Whether pressing Escape closes the drawer. @default true                                     |
| `blockScroll?`     | `boolean`                                | Whether document body scrolling is disabled when open. @default true                         |
| `portal?`          | `boolean`                                | Whether to render content through a DOM portal at document body level (React). @default true |
| `teleport?`        | `boolean`                                | Whether to render content through a Teleport target (Vue). @default true                     |

## 3. Slots & Children Projection

| Slot Name | Frameworks                                                                                    | Purpose                 |
| :-------- | :-------------------------------------------------------------------------------------------- | :---------------------- |
| `header`  | Vue (`<template #header>`), React (`header` prop/children), Svelte (`{#snippet header()}`)    | Content projection area |
| `default` | Vue (`<template #default>`), React (`default` prop/children), Svelte (`{#snippet default()}`) | Content projection area |

## 4. Emits & Event Handlers

| Emit Event                               | Signature / Payload     |
| :--------------------------------------- | :---------------------- |
| `{ "update:visible": [value: boolean] }` | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-drawer`, `.hf-drawer`
- Dedicated stylesheet: [`drawer.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/drawer.css)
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
- [x] Cross-adapter parity suite in `tests/parity/drawer.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
