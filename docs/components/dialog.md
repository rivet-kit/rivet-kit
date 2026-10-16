# Component Specification & Audit: `Dialog`

> **Package Slug:** `dialog`  
> **Canonical Core Contract:** [`packages/core/src/components/dialog.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/dialog.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/dialog.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/dialog.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                          | Contract Compliance  |
| :----------- | :----------------------: | :-------------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Dialog.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Dialog.tsx)        | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Dialog.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Dialog.vue)         | Strict Core Contract |
| **Svelte 5** |          ✅ Yes          | [`Dialog.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/Dialog.svelte) |    Svelte 5 Runes    |
| **Solid**    |          ✅ Yes          | [`Dialog.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/Dialog.tsx)        |    JSX Component     |
| **Astro**    |          ✅ Yes          | [`Dialog.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/Dialog.astro)    |     Astro Island     |

## 2. Core Interface & Props Definition

### `BaseDialogProps`

| Property           | Type                | Description / Contract Constraints                                                                  |
| :----------------- | :------------------ | :-------------------------------------------------------------------------------------------------- |
| `visible?`         | `boolean`           | Whether the dialog is visible and mounted in the active view. @default false                        |
| `header?`          | `string \| THeader` | Header title text or slot template displayed in the dialog title bar.                               |
| `footer?`          | `string \| TFooter` | Footer action buttons or slot template displayed at the bottom of the dialog.                       |
| `modal?`           | `boolean`           | Whether to display a backdrop overlay masking the background content. @default true                 |
| `closable?`        | `boolean`           | Whether to render an explicit close icon button in the header. @default true                        |
| `dismissableMask?` | `boolean`           | Whether clicking the modal backdrop mask closes the dialog. @default false                          |
| `closeOnEscape?`   | `boolean`           | Whether pressing the Escape key dismisses the dialog. @default true                                 |
| `blockScroll?`     | `boolean`           | Whether document body scrolling is locked while the dialog is visible. @default true                |
| `portal?`          | `boolean`           | Whether to render dialog content through a DOM portal at document body level (React). @default true |
| `teleport?`        | `boolean`           | Whether to render dialog content through a Teleport target (Vue). @default true                     |

## 3. Slots & Children Projection

| Slot Name | Frameworks                                                                                    | Purpose                 |
| :-------- | :-------------------------------------------------------------------------------------------- | :---------------------- |
| `default` | Vue (`<template #default>`), React (`default` prop/children), Svelte (`{#snippet default()}`) | Content projection area |
| `footer`  | Vue (`<template #footer>`), React (`footer` prop/children), Svelte (`{#snippet footer()}`)    | Content projection area |

## 4. Emits & Event Handlers

| Emit Event                               | Signature / Payload     |
| :--------------------------------------- | :---------------------- |
| `{ "update:visible": [value: boolean] }` | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-dialog`, `.hf-dialog`
- Dedicated stylesheet: [`dialog.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/dialog.css)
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
- [x] Cross-adapter parity suite in `tests/parity/dialog.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
