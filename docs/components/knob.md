# Component Specification & Audit: `Knob`

> **Package Slug:** `knob`  
> **Canonical Core Contract:** [`packages/core/src/components/knob.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/knob.types.ts)  
> **Dedicated Styling Module:** _Shared design tokens in `theme.css` / `extended.css`_

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                               | Contract Compliance  |
| :----------- | :----------------------: | :--------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Knob.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Knob.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Knob.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Knob.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                        |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                        |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                        |         N/A          |

## 2. Core Interface & Props Definition

### `BaseKnobProps`

| Property         | Type      | Description / Contract Constraints                                  |
| :--------------- | :-------- | :------------------------------------------------------------------ |
| `min?`           | `number`  | Minimum value bound of the circular dial. @default 0                |
| `max?`           | `number`  | Maximum value bound of the circular dial. @default 100              |
| `step?`          | `number`  | Step increment between values. @default 1                           |
| `size?`          | `number`  | Pixel diameter of the circular knob dial. @default 100              |
| `strokeWidth?`   | `number`  | Width stroke thickness of the circular arc track. @default 14       |
| `valueColor?`    | `string`  | CSS color string of the active filled arc.                          |
| `rangeColor?`    | `string`  | CSS color string of the background range arc.                       |
| `textColor?`     | `string`  | CSS color string of the centered text label.                        |
| `valueTemplate?` | `string`  | Template string format for centered text display (e.g. '{value}%'). |
| `disabled?`      | `boolean` | Whether the knob is disabled. @default false                        |
| `readonly?`      | `boolean` | Whether the knob is in read-only presentation mode. @default false  |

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

- Base classes: `.rk-knob`, `.hf-knob`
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
- [x] Cross-adapter parity suite in `tests/parity/knob.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
