# Component Specification & Audit: `Card`

> **Package Slug:** `card`  
> **Canonical Core Contract:** [`packages/core/src/components/card.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/card.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/card.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/card.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                      | Contract Compliance  |
| :----------- | :----------------------: | :---------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Card.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Card.tsx)        | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Card.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Card.vue)         | Strict Core Contract |
| **Svelte 5** |          ✅ Yes          | [`Card.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/Card.svelte) |    Svelte 5 Runes    |
| **Solid**    |          ✅ Yes          | [`Card.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/Card.tsx)        |    JSX Component     |
| **Astro**    |          ✅ Yes          | [`Card.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/Card.astro)    |     Astro Island     |

## 2. Core Interface & Props Definition

### `BaseCardProps`

| Property    | Type                 | Description / Contract Constraints                                                        |
| :---------- | :------------------- | :---------------------------------------------------------------------------------------- |
| `title?`    | `string \| TContent` | Primary title displayed prominently at the head of the card.                              |
| `subTitle?` | `string \| TContent` | Secondary subtitle displayed under the primary title. @deprecated Use `subtitle` instead. |
| `subtitle?` | `string \| TContent` | Secondary subtitle displayed under the primary title.                                     |
| `header?`   | `string \| TContent` | Header container or custom banner content placed above card body.                         |
| `footer?`   | `string \| TContent` | Footer action container or custom content placed at the base of the card.                 |

## 3. Slots & Children Projection

| Slot Name  | Frameworks                                                                                       | Purpose                 |
| :--------- | :----------------------------------------------------------------------------------------------- | :---------------------- |
| `header`   | Vue (`<template #header>`), React (`header` prop/children), Svelte (`{#snippet header()}`)       | Content projection area |
| `title`    | Vue (`<template #title>`), React (`title` prop/children), Svelte (`{#snippet title()}`)          | Content projection area |
| `subtitle` | Vue (`<template #subtitle>`), React (`subtitle` prop/children), Svelte (`{#snippet subtitle()}`) | Content projection area |
| `content`  | Vue (`<template #content>`), React (`content` prop/children), Svelte (`{#snippet content()}`)    | Content projection area |
| `default`  | Vue (`<template #default>`), React (`default` prop/children), Svelte (`{#snippet default()}`)    | Content projection area |
| `footer`   | Vue (`<template #footer>`), React (`footer` prop/children), Svelte (`{#snippet footer()}`)       | Content projection area |

## 4. Emits & Event Handlers

Standard native event delegation supported across all framework adapters:

- **React:** `onClick`, `onChange`, `onFocus`, `onBlur`, etc.
- **Vue 3:** `@click`, `@update:modelValue`, `@change`, etc.
- **Svelte 5:** `onclick`, `onchange`, `bind:value` / `bind:checked`.

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-card`, `.hf-card`
- Dedicated stylesheet: [`card.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/card.css)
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
- [x] Cross-adapter parity suite in `tests/parity/card.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
