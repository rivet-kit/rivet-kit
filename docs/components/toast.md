# Component Specification & Audit: `Toast`

> **Package Slug:** `toast`  
> **Canonical Core Contract:** [`packages/core/src/components/toast.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/toast.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/toast.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/toast.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                 | Contract Compliance  |
| :----------- | :----------------------: | :----------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`Toast.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/Toast.tsx) | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`Toast.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/Toast.vue)  | Strict Core Contract |
| **Svelte 5** | ⏳ Experimental Preview  | N/A                                                                                                          |         N/A          |
| **Solid**    | ⏳ Experimental Preview  | N/A                                                                                                          |         N/A          |
| **Astro**    | ⏳ Experimental Preview  | N/A                                                                                                          |         N/A          |

## 2. Core Interface & Props Definition

### `ToastMessage`

| Property   | Type            | Description / Contract Constraints                             |
| :--------- | :-------------- | :------------------------------------------------------------- |
| `id`       | `number`        | Unique numeric identifier for the toast message.               |
| `severity` | `ToastSeverity` | Semantic color severity level.                                 |
| `summary?` | `string`        | Bold summary headline text of the toast message.               |
| `detail?`  | `string`        | Secondary explanatory detail message text.                     |
| `life?`    | `number`        | Auto-dismissal timeout duration in milliseconds. @default 3000 |

### `BaseToastProps`

| Property    | Type | Description / Contract Constraints                                                        |
| :---------- | :--- | :---------------------------------------------------------------------------------------- |
| `position?` | ``   | Screen viewport docking anchor position for floating toast messages. @default 'top-right' |

### Type Aliases & Unions

| Type Alias      | Definition                     |
| :-------------- | :----------------------------- |
| `ToastSeverity` | `ComponentSeverity \| "error"` |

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

- Base classes: `.rk-toast`, `.hf-toast`
- Dedicated stylesheet: [`toast.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/toast.css)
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
- [x] Cross-adapter parity suite in `tests/parity/toast.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
