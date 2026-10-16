# Component Specification & Audit: `Button`

> **Package Slug:** `button`  
> **Canonical Core Contract:** [`packages/core/src/components/button.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/button.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/button.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/button.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                          | Contract Compliance  |
| :----------- | :----------------------: | :-------------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Button.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Button.tsx)        | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Button.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Button.vue)         | Strict Core Contract |
| **Svelte 5** |          ✅ Yes          | [`Button.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/Button.svelte) |    Svelte 5 Runes    |
| **Solid**    |          ✅ Yes          | [`Button.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/Button.tsx)        |    JSX Component     |
| **Astro**    |          ✅ Yes          | [`Button.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/Button.astro)    |     Astro Island     |

## 2. Core Interface & Props Definition

### `BaseButtonProps`

| Property    | Type             | Description / Contract Constraints                                                                                  |
| :---------- | :--------------- | :------------------------------------------------------------------------------------------------------------------ |
| `label?`    | `string`         | Text label displayed inside the button.                                                                             |
| `type?`     | `ButtonType`     | HTML button behavior type attribute. @default 'button'                                                              |
| `disabled?` | `boolean`        | Whether the button is disabled and prevents user interaction. @default false                                        |
| `variant?`  | `ButtonVariant`  | Structural style variant ('solid', 'outlined', 'ghost', 'link'). @default 'solid'                                   |
| `severity?` | `ButtonSeverity` | Semantic color scheme ('primary', 'secondary', 'success', 'info', 'warn', 'danger', 'contrast'). @default 'primary' |
| `size?`     | `ButtonSize`     | Size scale of the button ('sm', 'md', 'lg', 'small', 'large'). @default 'md'                                        |
| `rounded?`  | `boolean`        | Whether the button has fully pill-rounded border corners. @default false                                            |
| `text?`     | `boolean`        | Whether the button is rendered as borderless and transparent text. @default false                                   |
| `icon?`     | `string`         | Icon glyph name rendered alongside or inside the button.                                                            |
| `loading?`  | `boolean`        | Whether the button shows a loading spinner and disables user interaction. @default false                            |

### Type Aliases & Unions

| Type Alias           | Definition                                             |
| :------------------- | :----------------------------------------------------- |
| `ButtonStyleVariant` | `"solid" \| "outlined" \| "ghost" \| "link"`           |
| `ButtonVariant`      | `ButtonStyleVariant \| ComponentSeverity \| "warning"` |
| `ButtonSeverity`     | `ComponentSeverity \| "warning"`                       |
| `ButtonSize`         | `ComponentSize \| "small" \| "large"`                  |
| `ButtonType`         | `"button" \| "submit" \| "reset"`                      |

## 3. Slots & Children Projection

| Slot Name | Frameworks                                                                                    | Purpose                 |
| :-------- | :-------------------------------------------------------------------------------------------- | :---------------------- |
| `default` | Vue (`<template #default>`), React (`default` prop/children), Svelte (`{#snippet default()}`) | Content projection area |

## 4. Emits & Event Handlers

| Emit Event                       | Signature / Payload     |
| :------------------------------- | :---------------------- |
| `{ click: [event: MouseEvent] }` | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-button`, `.hf-button`
- Dedicated stylesheet: [`button.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/button.css)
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
- [x] Cross-adapter parity suite in `tests/parity/button.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
