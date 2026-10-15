# Rivet Kit ⚡

[![CI](https://github.com/rivet-kit/rivet-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/rivet-kit/rivet-kit/actions/workflows/ci.yml)
[![TypeScript 7](https://img.shields.io/badge/TypeScript-7.0.2-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![Packages](https://img.shields.io/badge/GitHub-Packages-orange?logo=github)](https://github.com/orgs/rivet-kit/packages)

A universal, multi-framework UI component ecosystem built for high-performance TypeScript web applications. Rivet Kit delivers 45+ turn-key primitives, enterprise layout components, and design tokens with **identical, interchangeable APIs** across **Vue 3**, **React**, and future frameworks like **Astro** and **Svelte**.

---

## 💡 Why Rivet Kit? (vs. The Alternatives)

Frontend engineering teams often struggle with a painful choice between **bare-bones unstyled engines** and **rigid, single-framework monolithic suites**. Rivet Kit occupies the sweet spot: **fully styled, production-ready, beautiful UI primitives AND enterprise layout components** built on an open CSS custom-property design system with a single source of truth for types.

### Architectural Comparison

| Dimension                   | **Rivet Kit**                                                    | **Ark UI / Zag.js**               | **Radix Themes**               | **Tailwind Catalyst**    | **Headless UI**                   |
| :-------------------------- | :--------------------------------------------------------------- | :-------------------------------- | :----------------------------- | :----------------------- | :-------------------------------- |
| **Framework Support**       | **Vue 3 + React + Astro** (via `@rivet-kit/core`)                | React, Vue, Solid                 | **React ONLY**                 | **React ONLY**           | React & Vue (divergent APIs)      |
| **Visual Aesthetics**       | **Pre-styled, modern dark/light system** with HSL tokens         | **None** (100% unstyled headless) | Styled (Radix theme)           | Tailwind classes         | **None** (100% unstyled)          |
| **Enterprise Layouts**      | **Yes** (`AppNavbar`, `AppFooter`, `DataTable`, `StatsCard`)     | **No** (atomic controls only)     | **No** (basic containers only) | Basic templates          | **No** (only ~10 small controls)  |
| **Component Catalog**       | **45+ components** (Forms, Data, Menus, Navbars, Toasts)         | ~25 atomic primitives             | ~30 components                 | ~15 components           | **~10 components** (tiny catalog) |
| **API Uniformity**          | **100% interchangeable** via `@rivet-kit/core`                   | Diverges per adapter              | N/A (React only)               | N/A (React only)         | Inconsistent prop conventions     |
| **Icon Catalog & Registry** | **Built-in semantic tokens** (`IconName`, `IconToken`)           | **None**                          | Fixed palette                  | Unbundled Heroicons      | **None**                          |
| **Distribution Model**      | **SemVer npm package ecosystem**                                 | npm package                       | npm package                    | **Copy-paste code dump** | npm package                       |
| **Runtime Overhead**        | **Zero runtime engine** (Pure CSS variables + native components) | Heavy state machines (XState)     | React context trees            | Tailwind compiler        | Transition wrappers               |

---

### Why Not Just Use One of the Others?

1. **Ark UI / Zag.js**:
   - _The Problem_: Purely headless. You must spend weeks writing CSS, defining dark mode palettes, building loading states, and assembling layout components from scratch. It also runs heavy finite-state-machine runtimes under the hood for even simple controls.
   - _The Rivet Advantage_: Rivet Kit gives you complete, accessible behavior **and** an out-of-the-box, premium design system that you can theme instantly with CSS variables.

2. **Radix Themes**:
   - _The Problem_: **Hard-locked to React.** If you build an Astro marketing site, a Vue 3 dashboard, or micro-frontends, Radix is completely unusable outside React.
   - _The Rivet Advantage_: Learn the API once. The exact same prop names and token scales work across Vue 3 and React without context switching.

3. **Tailwind Catalyst**:
   - _The Problem_: **Not an npm package.** It is a paid, copy-paste repository of React-only files that don't receive upstream package updates or automated bug fixes.
   - _The Rivet Advantage_: Rivet Kit is a clean, versioned, open-source package ecosystem managed by automated SemVer releases and changelogs.

4. **Headless UI**:
   - _The Problem_: An abandoned micro-catalog (~10 components). Lacks `DataTable`, `AppNavbar`, `AppFooter`, `Paginator`, `Steps`, `Timeline`, `StatsCard`, `Rating`, `Knob`, `Toast`, and design tokens.
   - _The Rivet Advantage_: Rivet Kit provides a complete, modern application suite covering high-level layouts down to granular inputs.

---

## 📦 Packages in This Monorepo

| Package                                  | Status                                   | Version | Description                                                      |
| :--------------------------------------- | :--------------------------------------- | :------ | :--------------------------------------------------------------- |
| [`@rivet-kit/core`](./packages/core)     | **Foundation / Active**                  | `0.1.0` | Canonical type specifications, design tokens, and icon contracts |
| [`@rivet-kit/vue3`](./packages/vue3)     | **Production Candidate** (DoD hardening) | `0.2.0` | UI primitives, components, and layout templates for Vue 3        |
| [`@rivet-kit/react`](./packages/react)   | **Production Candidate** (DoD hardening) | `0.2.0` | UI primitives, components, and layout templates for React        |
| [`@rivet-kit/astro`](./packages/astro)   | **Experimental** (Quarantined)           | `0.1.0` | Zero-JS SSR UI primitives and layout templates for Astro         |
| [`@rivet-kit/svelte`](./packages/svelte) | **Experimental** (Quarantined)           | `0.1.0` | Reactive UI primitives and layout templates for Svelte 5         |
| [`@rivet-kit/solid`](./packages/solid)   | **Experimental** (Quarantined)           | `0.1.0` | High-performance reactive UI primitives for SolidJS              |

---

## 🚀 Quickstart & Interchangeable API

Rivet Kit components share identical prop signatures across frameworks:

### React

```tsx
import { Button, AppNavbar, StatsCard, DataTable, Column } from "@rivet-kit/react";
import "@rivet-kit/react/style.css";

export function Dashboard() {
  return (
    <>
      <AppNavbar
        brandName="Acme"
        homeTo="/"
        locale="en"
        localeOptions={[{ label: "English", value: "en" }]}
        localeAriaLabel="Language"
        themeIcon="moon"
        themeLabel="Dark Mode"
        menuOpenLabel="Open Menu"
        menuCloseLabel="Close Menu"
      />
      <StatsCard label="Active Nodes" value={142} icon="chartBar" color="green" highlight />
      <Button label="Deploy Cluster" variant="primary" size="md" icon="check" />
    </>
  );
}
```

### Vue 3

```vue
<script setup lang="ts">
import { Button, AppNavbar, StatsCard, DataTable, Column } from "@rivet-kit/vue3";
import "@rivet-kit/vue3/style.css";
</script>

<template>
  <AppNavbar
    brand-name="Acme"
    home-to="/"
    locale="en"
    :locale-options="[{ label: 'English', value: 'en' }]"
    locale-aria-label="Language"
    theme-icon="moon"
    theme-label="Dark Mode"
    menu-open-label="Open Menu"
    menu-close-label="Close Menu"
  />
  <StatsCard label="Active Nodes" :value="142" icon="chartBar" color="green" highlight />
  <Button label="Deploy Cluster" variant="primary" size="md" icon="check" />
</template>
```

---

## 📥 Installation

Packages are published to GitHub Packages under the `@rivet-kit` scope.

### 1. Configure `.npmrc`

```ini
@rivet-kit:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

### 2. Install Your Framework Adapter

```bash
# For Vue 3
npm install @rivet-kit/vue3

# For React
npm install @rivet-kit/react

# For Astro
npm install @rivet-kit/astro

# For Svelte
npm install @rivet-kit/svelte

# For Solid
npm install @rivet-kit/solid

# For framework-agnostic types, tokens, and icon registry
npm install @rivet-kit/core
```

---

## 🎨 Extensible Icons: Pictogrammers & External Libraries

Rivet Kit makes it effortless to use icons from [Pictogrammers](https://pictogrammers.com/) (`@mdi/js`, Memory), FontAwesome, Lucide, or custom SVGs. You have three flexible options:

### 1. Direct SVG Path (e.g. Pictogrammers `@mdi/js`)

```tsx
import { HfIcon } from "@rivet-kit/react"; // or @rivet-kit/vue3, @rivet-kit/astro, @rivet-kit/svelte, @rivet-kit/solid
import { mdiRocketLaunch } from "@mdi/js";

export function LaunchWidget() {
  return <HfIcon path={mdiRocketLaunch} size={28} className="text-emerald-400" />;
}
```

### 2. Global Icon Registration

Register icons once in your application entry point, and use them everywhere by name:

```ts
import { registerIcons } from "@rivet-kit/core";
import { mdiRocketLaunch, mdiAccount, mdiLightningBolt } from "@mdi/js";

registerIcons({
  "mdi:rocket": mdiRocketLaunch,
  "mdi:account": mdiAccount,
  "mdi:lightning": mdiLightningBolt,
  "custom:badge": {
    path: "M10 10 H20 V20 H10 Z",
    viewBox: "0 0 32 32",
  },
});
```

Then in any component across any framework:

```tsx
<HfIcon name="mdi:rocket" size={24} />
<HfIcon name="custom:badge" size={32} />
```

### 3. Automatic Path Detection & Custom ViewBoxes

Any raw SVG path string passed to `name` or `path` is automatically detected:

```tsx
<HfIcon name="M12,4A4,4 0 0,1 16,8..." viewBox="0 0 24 24" />
```

---

## 🛠️ Development & Quality Standards

Rivet Kit is built with high-velocity, modern tooling and strict quality gates:

- **TypeScript 7.0.2** native compiler with zero `any` policy
- **Vite 8** bundle engine
- **OxLint** linting with 0 warnings policy
- **OxFmt** high-speed code formatting
- **Vitest** with 410+ comprehensive unit, contract, and parity tests (>95% coverage)
- **Playwright + Axe** automated WCAG 2.1 AA accessibility validation
- **Playwright Visual Regression** multi-viewport golden snapshot suites
- **Stryker Mutator** mutation testing (>90% mutation kill rate)
- **CSS Architecture Validator** ensuring 100% tokenized `--hf-*` styles
- **Release Please** for automated SemVer tags and changelogs

```bash
# Run linting across all packages and CSS validator
npm run lint

# Check code formatting
npm run format:check

# Run TypeScript typechecks across all packages
npm run typecheck

# Run all unit and contract tests with coverage
npm run test:coverage

# Run cross-framework parity tests
npm run test:parity

# Run automated WCAG 2.1 AA accessibility tests
npm run test:a11y

# Run multi-viewport visual regression tests
npm run test:visual

# Run mutation testing
npm run test:mutation

# Build all package bundles (ESM, CJS, CSS, types)
npm run build
```

---

## 📄 License

MIT © [Rivet Kit Authors](https://github.com/rivet-kit).
