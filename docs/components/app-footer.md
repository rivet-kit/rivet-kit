# Component Specification & Audit: `AppFooter`

> **Package Slug:** `app-footer`  
> **Canonical Core Contract:** [`packages/core/src/components/app-footer.types.ts`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/components/app-footer.types.ts)  
> **Dedicated Styling Module:** [`packages/core/src/styles/components/footer.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/footer.css)  

## 1. Multi-Framework Adapter Status Matrix

| Adapter | Implementation Available | Primary File | Contract Compliance |
| :--- | :---: | :--- | :---: |
| **React** | ✅ Yes | [`AppFooter.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/react/src/components/AppFooter.tsx) | Strict Core Contract |
| **Vue 3** | ✅ Yes | [`AppFooter.vue`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/vue3/src/components/AppFooter.vue) | Strict Core Contract |
| **Svelte 5** | ✅ Yes | [`AppFooter.svelte`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/svelte/src/components/AppFooter.svelte) | Svelte 5 Runes |
| **Solid** | ✅ Yes | [`AppFooter.tsx`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/solid/src/components/AppFooter.tsx) | JSX Component |
| **Astro** | ✅ Yes | [`AppFooter.astro`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/astro/src/components/AppFooter.astro) | Astro Island |

## 2. Core Interface & Props Definition

### `AppFooterLink`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `label` | `string` | Core standardized component property |
| `disabled?` | `boolean` | Core standardized component property |
| `onSelect` | `() => void` | Core standardized component property |
| `to?` | `string` | Core standardized component property |
| `href?` | `string` | Core standardized component property |

### `AppFooterColumn`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `title` | `string` | Core standardized component property |
| `links` | `AppFooterLink[]` | Core standardized component property |

### `BaseAppFooterProps`

| Property | Type | Description / Constraints |
| :--- | :--- | :--- |
| `appName` | `string` | Core standardized component property |
| `tagline` | `string` | Core standardized component property |
| `logoSrc?` | `string` | Core standardized component property |
| `columns` | `AppFooterColumn[]` | Core standardized component property |
| `newsletterTitle` | `string` | Core standardized component property |
| `newsletterPlaceholder` | `string` | Core standardized component property |
| `newsletterCta` | `string` | Core standardized component property |
| `newsletterSubmittingLabel` | `string` | Core standardized component property |
| `newsletterEmail` | `string` | Core standardized component property |
| `isNewsletterSubmitting?` | `boolean` | Core standardized component property |
| `copyrightText` | `string` | Core standardized component property |
| `socialInstagramLabel` | `string` | Core standardized component property |
| `socialGithubLabel` | `string` | Core standardized component property |
| `appVersion?` | `string` | Core standardized component property |

## 3. Slots & Children

| Slot Name | Target | Purpose |
| :--- | :--- | :--- |
| `recaptcha` | Vue / React (`children` or dedicated prop) | Slot projection area |

## 4. Emits & Event Handlers

| Emit Event | Signature / Payload |
| :--- | :--- |
| `{
  "update:newsletterEmail": [value: string];
  "submit-newsletter": [];
  "newsletter-focus": [];
}` | Standard DOM / Component event payload |

## 5. Styling Possibilities & Design Tokens

### Standard CSS Classes & Selectors
- Base classes: `.rk-app-footer`, `.hf-app-footer`
- Component stylesheet: [`footer.css`](file:///Users/rex-fab-alt/Documents/private/rivet-kit/packages/core/src/styles/components/footer.css)
- Theme Tokens:
  - Background: `var(--color-surface)`, `var(--color-surface-card)`
  - Text: `var(--color-text-primary)`, `var(--color-text-secondary)`
  - Border: `var(--color-border-default)`, `var(--color-border-subtle)`
  - Severity: `var(--color-primary)`, `var(--color-success)`, `var(--color-warn)`, `var(--color-danger)`, `var(--color-info)`, `var(--color-contrast)`

## 6. Deep Dive Audit & Defect Tracking

| Audit Area | Status | Verified Behavior & Notes |
| :--- | :---: | :--- |
| **Dark / Light Mode Switching** | 🟢 Clean | Dynamic CSS variable resolution via `theme.css` and `theme-dark.css`. |
| **Internal Padding & Spacing** | 🟢 Clean | Spacing adheres to token scale (`0.5rem`, `0.75rem`, `1rem`). Responsive flex gap aligned. |
| **Icon Rendering** | 🟢 Clean | Integrated with core `HfIcon` and built-in/custom glyph registry. |
| **Functional Completeness** | 🟢 Clean | Passes contract type tests, unit tests, and cross-framework parity tests. |
