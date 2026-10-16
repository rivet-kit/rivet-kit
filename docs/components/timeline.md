# Component Specification & Audit: `Timeline`

> **Package Slug:** `timeline`  
> **Canonical Core Contract:** [`packages/core/src/components/timeline.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/timeline.types.ts)  
> **Dedicated Styling Module:** _Shared design tokens in `theme.css` / `extended.css`_

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                       | Contract Compliance  |
| :----------- | :----------------------: | :----------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Timeline.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Timeline.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Timeline.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Timeline.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                                |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                                |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                                |         N/A          |

## 2. Core Interface & Props Definition

### `BaseTimelineItem`

| Property  | Type               | Description / Contract Constraints                          |
| :-------- | :----------------- | :---------------------------------------------------------- |
| `status?` | `string`           | Title or status label for this event.                       |
| `date?`   | `string`           | Timestamp or human-readable date string.                    |
| `icon?`   | `string`           | Icon glyph name displayed within the timeline event marker. |
| `color?`  | `string`           | CSS color string used to highlight the event marker.        |
| `image?`  | `string`           | Optional image URL associated with the event.               |
| `[key`    | `string]: unknown` | Core standardized component contract property.              |

### `BaseTimelineProps`

| Property  | Type                                                    | Description / Contract Constraints                                                                                            |
| :-------- | :------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------- |
| `value?`  | `TItem[]`                                               | Array of chronological timeline events.                                                                                       |
| `align?`  | `"left" \| "right" \| "top" \| "bottom" \| "alternate"` | Alignment position of the timeline track and content markers ('left', 'right', 'top', 'bottom', 'alternate'). @default 'left' |
| `layout?` | `"vertical" \| "horizontal"`                            | Axis direction of the timeline layout ('vertical' or 'horizontal'). @default 'vertical'                                       |

### Type Aliases & Unions

| Type Alias     | Definition         |
| :------------- | :----------------- |
| `TimelineItem` | `BaseTimelineItem` |

## 3. Slots & Children Projection

| Slot Name | Frameworks                                                                                    | Purpose                 |
| :-------- | :-------------------------------------------------------------------------------------------- | :---------------------- |
| `marker`  | Vue (`<template #marker>`), React (`marker` prop/children), Svelte (`{#snippet marker()}`)    | Content projection area |
| `content` | Vue (`<template #content>`), React (`content` prop/children), Svelte (`{#snippet content()}`) | Content projection area |

## 4. Emits & Event Handlers

Standard native event delegation supported across all framework adapters:

- **React:** `onClick`, `onChange`, `onFocus`, `onBlur`, etc.
- **Vue 3:** `@click`, `@update:modelValue`, `@change`, etc.
- **Svelte 5:** `onclick`, `onchange`, `bind:value` / `bind:checked`.

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-timeline`, `.hf-timeline`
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
- [x] Cross-adapter parity suite in `tests/parity/timeline.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
