# Component Specification & Audit: `AppFooter`

> **Package Slug:** `app-footer`  
> **Canonical Core Contract:** [`packages/core/src/components/app-footer.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/app-footer.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/footer.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/footer.css)

## 1. Multi-Framework Adapter Status Matrix

| Adapter      | Implementation Available | Primary File                                                                                                                | Contract Compliance  |
| :----------- | :----------------------: | :-------------------------------------------------------------------------------------------------------------------------- | :------------------: |
| **React**    |          ✅ Yes          | [`AppFooter.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/AppFooter.tsx)        | Strict Core Contract |
| **Vue 3**    |          ✅ Yes          | [`AppFooter.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/AppFooter.vue)         | Strict Core Contract |
| **Svelte 5** |          ✅ Yes          | [`AppFooter.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/AppFooter.svelte) |    Svelte 5 Runes    |
| **Solid**    |          ✅ Yes          | [`AppFooter.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/AppFooter.tsx)        |    JSX Component     |
| **Astro**    |          ✅ Yes          | [`AppFooter.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/AppFooter.astro)    |     Astro Island     |

## 2. Core Interface & Props Definition

### `AppFooterLink`

| Property    | Type         | Description / Contract Constraints                 |
| :---------- | :----------- | :------------------------------------------------- |
| `label`     | `string`     | Visible label text for the link.                   |
| `disabled?` | `boolean`    | Whether the link is disabled. @default false       |
| `onSelect`  | `() => void` | Callback invoked when the footer link is selected. |
| `to?`       | `string`     | Client-side router target path.                    |
| `href?`     | `string`     | External destination URL.                          |

### `AppFooterColumn`

| Property | Type              | Description / Contract Constraints              |
| :------- | :---------------- | :---------------------------------------------- |
| `title`  | `string`          | Column section header title.                    |
| `links`  | `AppFooterLink[]` | Array of footer links belonging to this column. |

### `BaseAppFooterProps`

| Property                    | Type                | Description / Contract Constraints                                           |
| :-------------------------- | :------------------ | :--------------------------------------------------------------------------- |
| `appName`                   | `string`            | Application or product name.                                                 |
| `tagline`                   | `string`            | Short tagline or motto displayed below the brand name.                       |
| `logoSrc?`                  | `string`            | Image URL for the brand logo.                                                |
| `columns`                   | `AppFooterColumn[]` | Navigation link columns rendered across the footer.                          |
| `newsletterTitle`           | `string`            | Title text for the newsletter subscription block.                            |
| `newsletterPlaceholder`     | `string`            | Placeholder string for the newsletter email input.                           |
| `newsletterCta`             | `string`            | Call-to-action button text for the newsletter subscribe button.              |
| `newsletterSubmittingLabel` | `string`            | Loading label displayed while a newsletter submission is in flight.          |
| `newsletterEmail`           | `string`            | Bound newsletter email address string.                                       |
| `isNewsletterSubmitting?`   | `boolean`           | Whether a newsletter submission request is currently loading. @default false |
| `copyrightText`             | `string`            | Copyright notice text displayed in the bottom footer row.                    |
| `socialInstagramLabel`      | `string`            | Accessible ARIA label for the Instagram social icon link.                    |
| `socialGithubLabel`         | `string`            | Accessible ARIA label for the GitHub social icon link.                       |
| `appVersion?`               | `string`            | Version badge string displayed alongside copyright notice.                   |

## 3. Slots & Children Projection

| Slot Name   | Frameworks                                                                                          | Purpose                 |
| :---------- | :-------------------------------------------------------------------------------------------------- | :---------------------- |
| `recaptcha` | Vue (`<template #recaptcha>`), React (`recaptcha` prop/children), Svelte (`{#snippet recaptcha()}`) | Content projection area |

## 4. Emits & Event Handlers

| Emit Event                                 | Signature / Payload     |
| :----------------------------------------- | :---------------------- |
| `{                                         |
| "update:newsletterEmail": [value: string]; |
| "submit-newsletter": [];                   |
| "newsletter-focus": [];                    |
| }`                                         | Standard event dispatch |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors

- Base classes: `.rk-app-footer`, `.hf-app-footer`
- Dedicated stylesheet: [`footer.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/footer.css)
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
- [x] Cross-adapter parity suite in `tests/parity/app-footer.parity.test.tsx` (or shared suite).
- [ ] Track ongoing visual and keyboard navigation polish in Nexus Orchestrator.
