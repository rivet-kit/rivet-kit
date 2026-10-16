# Component Specification & Audit: `AppNavbar`

> **Package Slug:** `app-navbar`  
> **Canonical Core Contract:** [`packages/core/src/components/app-navbar.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/app-navbar.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/navbar.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/navbar.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                                | Contract Compliance  |
| :----------- | :----------------------: | :-------------------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`AppNavbar.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/AppNavbar.tsx)        | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`AppNavbar.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/AppNavbar.vue)         | Strict Core Contract |
| **Svelte 5** |          ✅ Yes          | [`AppNavbar.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/AppNavbar.svelte) |    Svelte 5 Runes    |
| **Solid**    |          ✅ Yes          | [`AppNavbar.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/AppNavbar.tsx)        |    JSX Component     |
| **Astro**    |          ✅ Yes          | [`AppNavbar.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/AppNavbar.astro)    |     Astro Island     |

## 2. Core Interface & Props Definition

### `AppNavbarLink`

| Property  | Type      | Description / Contract Constraints                                  |
| :-------- | :-------- | :------------------------------------------------------------------ |
| `label`   | `string`  | Visible label text for the link.                                    |
| `to?`     | `string`  | Client-side router target path.                                     |
| `href?`   | `string`  | External URL destination for standard anchor navigation.            |
| `active?` | `boolean` | Whether the link represents the current active page. @default false |

### `AppNavbarLocaleOption`

| Property | Type               | Description / Contract Constraints                           |
| :------- | :----------------- | :----------------------------------------------------------- |
| `label`  | `string`           | Human-readable language name (e.g. 'English', 'Français').   |
| `value`  | `string`           | BCP 47 language code or locale identifier (e.g. 'en', 'fr'). |
| `[key`   | `string]: unknown` | Core standardized component contract property.               |

### `BaseAppNavbarProps`

| Property          | Type                      | Description / Contract Constraints                                                         |
| :---------------- | :------------------------ | :----------------------------------------------------------------------------------------- |
| `homeTo`          | `string`                  | Target destination route for clicking the brand logo or title.                             |
| `links?`          | `AppNavbarLink[]`         | Array of primary navigation links displayed across the navbar.                             |
| `locale`          | `string`                  | Currently active locale code.                                                              |
| `localeOptions`   | `AppNavbarLocaleOption[]` | Available locale choices rendered in the language switcher.                                |
| `localeAriaLabel` | `string`                  | Accessible ARIA label for the locale switcher dropdown.                                    |
| `themeIcon`       | `string`                  | Icon glyph name displayed for the theme toggle button.                                     |
| `themeLabel`      | `string`                  | Accessible text label for the theme toggle button.                                         |
| `brandName?`      | `string`                  | Brand text title displayed next to the logo.                                               |
| `logoSrc?`        | `string`                  | Image URL for the brand logo.                                                              |
| `menuOpenLabel`   | `string`                  | Accessible label for opening the mobile hamburger drawer menu.                             |
| `menuCloseLabel`  | `string`                  | Accessible label for closing the mobile hamburger drawer menu.                             |
| `compactMobile?`  | `boolean`                 | Whether to force compact mobile drawer layout regardless of viewport width. @default false |

## 3. Slots & Children Projection

| Slot Name        | Frameworks                                                                                                         | Purpose                 |
| :--------------- | :----------------------------------------------------------------------------------------------------------------- | :---------------------- |
| `leading`        | Vue (`<template #leading>`), React (`leading` prop/children), Svelte (`{#snippet leading()}`)                      | Content projection area |
| `logo`           | Vue (`<template #logo>`), React (`logo` prop/children), Svelte (`{#snippet logo()}`)                               | Content projection area |
| `actions`        | Vue (`<template #actions>`), React (`actions` prop/children), Svelte (`{#snippet actions()}`)                      | Content projection area |
| `drawer-actions` | Vue (`<template #drawer-actions>`), React (`drawer-actions` prop/children), Svelte (`{#snippet drawer-actions()}`) | Content projection area |

## 4. Emits & Event Handlers

| Emit Event                        | Signature / Payload     |
| :-------------------------------- | :---------------------- |
| `{                                |
| "update:locale": [value: string]; |
| "toggle-theme": [];               |
| }`                                | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-app-navbar`, `.hf-app-navbar`
- Dedicated stylesheet: [`navbar.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/navbar.css)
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
- [x] Cross-adapter parity suite in `tests/parity/app-navbar.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
