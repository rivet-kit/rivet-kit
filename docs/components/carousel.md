# Component Specification & Audit: `Carousel`

> **Package Slug:** `carousel`  
> **Canonical Core Contract:** [`packages/core/src/components/carousel.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/carousel.types.ts)  
> **Dedicated Styling Module:** _Shared design tokens in `theme.css` / `extended.css`_

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                       | Contract Compliance  |
| :----------- | :----------------------: | :----------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Carousel.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Carousel.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Carousel.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Carousel.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                                |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                                |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                                |         N/A          |

## 2. Core Interface & Props Definition

### `BaseCarouselProps`

| Property            | Type      | Description / Contract Constraints                                                                    |
| :------------------ | :-------- | :---------------------------------------------------------------------------------------------------- |
| `value?`            | `TItem[]` | Collection array of items displayed across carousel slides.                                           |
| `numVisible?`       | `number`  | Number of visible slide items presented concurrently in viewport. @default 1                          |
| `numScroll?`        | `number`  | Number of slide items to advance upon scroll or next/prev action. @default 1                          |
| `circular?`         | `boolean` | Whether slide navigation loops infinitely from last item back to first. @default false                |
| `autoplayInterval?` | `number`  | Time interval in milliseconds between automated slide transitions (0 to disable autoplay). @default 0 |

### Type Aliases & Unions

| Type Alias      | Definition          |
| :-------------- | :------------------ |
| `CarouselProps` | `BaseCarouselProps` |

## 3. Slots & Children Projection

| Slot Name | Frameworks                                                                           | Purpose                 |
| :-------- | :----------------------------------------------------------------------------------- | :---------------------- |
| `item`    | Vue (`<template #item>`), React (`item` prop/children), Svelte (`{#snippet item()}`) | Content projection area |

## 4. Emits & Event Handlers

Standard native event delegation supported across all framework adapters:

- **React:** `onClick`, `onChange`, `onFocus`, `onBlur`, etc.
- **Vue 3:** `@click`, `@update:modelValue`, `@change`, etc.
- **Svelte 5:** `onclick`, `onchange`, `bind:value` / `bind:checked`.

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-carousel`, `.hf-carousel`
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
- [x] Cross-adapter parity suite in `tests/parity/carousel.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
