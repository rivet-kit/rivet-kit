# Rivet Kit ⚡

[![CI](https://github.com/rivet-kit/rivet-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/rivet-kit/rivet-kit/actions/workflows/ci.yml)
[![TypeScript 7](https://img.shields.io/badge/TypeScript-7.0.2-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![Packages](https://img.shields.io/badge/GitHub-Packages-orange?logo=github)](https://github.com/orgs/rivet-kit/packages)

A universal, multi-framework UI component ecosystem built for high-performance TypeScript, Rust, and Go web applications. Rivet Kit delivers 48 turn-key primitives, enterprise layout components, 48 SVG glyphs, and self-contained design tokens with **identical, interchangeable APIs** across **React**, **Vue 3**, **Svelte 5**, **Astro**, **SolidJS**, **Rust**, and **Go**.

---

## 💡 Why Rivet Kit? (vs. The Alternatives)

Frontend engineering teams often struggle with a painful choice between **bare-bones unstyled engines** and **rigid, single-framework monolithic suites**. Rivet Kit occupies the sweet spot: **fully styled, production-ready, beautiful UI primitives AND enterprise layout components** built on an open CSS custom-property design system with a single source of truth for types.

### Architectural Comparison

| Dimension                   | **Rivet Kit**                                                    | **Ark UI / Zag.js**               | **Radix Themes**               | **Tailwind Catalyst**    | **Headless UI**                   |
| :-------------------------- | :--------------------------------------------------------------- | :-------------------------------- | :----------------------------- | :----------------------- | :-------------------------------- |
| **Framework Support**       | **React + Vue 3 + Svelte 5 + Astro + SolidJS + Rust + Go**       | React, Vue, Solid                 | **React ONLY**                 | **React ONLY**           | React & Vue (divergent APIs)      |
| **Visual Aesthetics**       | **Pre-styled, modern dark/light system** with self-contained CSS | **None** (100% unstyled headless) | Styled (Radix theme)           | Tailwind classes         | **None** (100% unstyled)          |
| **Enterprise Layouts**      | **Yes** (`AppNavbar`, `AppFooter`, `DataTable`, `StatsCard`)     | **No** (atomic controls only)     | **No** (basic containers only) | Basic templates          | **No** (only ~10 small controls)  |
| **Component Catalog**       | **48 components** (Forms, Data, Menus, Navbars, Toasts)          | ~25 atomic primitives             | ~30 components                 | ~15 components           | **~10 components** (tiny catalog) |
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

## 📦 Packages & Ecosystem Targets

| Package / Crate / Module                 | Status     | Version | Description                                                                     |
| :--------------------------------------- | :--------- | :------ | :------------------------------------------------------------------------------ |
| [`@rivet-kit/core`](./packages/core)     | **Stable** | `0.2.0` | Canonical type specifications, design tokens, CSS, and 48 icon glyphs           |
| [`@rivet-kit/react`](./packages/react)   | **Stable** | `0.3.0` | UI primitives, components, and layout templates for React 18 & 19               |
| [`@rivet-kit/vue3`](./packages/vue3)     | **Stable** | `0.3.0` | UI primitives, components, and layout templates for Vue 3                       |
| [`@rivet-kit/svelte`](./packages/svelte) | **Stable** | `0.2.0` | Native Svelte 5 runes UI primitives and layout templates                        |
| [`@rivet-kit/astro`](./packages/astro)   | **Stable** | `0.2.0` | Zero-JS SSR UI primitives and layout templates for Astro                        |
| [`@rivet-kit/solid`](./packages/solid)   | **Stable** | `0.2.0` | Fine-grained reactive UI primitives (client & SSR) for SolidJS                  |
| [`crates/rivet-kit`](./crates/rivet-kit) | **Stable** | `0.1.0` | Official Rust crate with typed tokens, embedded CSS, and SVG/HTML helpers       |
| [`pkg/rivetkit`](./pkg/rivetkit)         | **Stable** | `0.1.0` | Official Go module with typed tokens, embedded CSS, and `html/template` helpers |

---

## 🚀 Quickstart & Interchangeable API

Rivet Kit components share identical prop signatures across frameworks (and support both `<Button />` and `<RkButton />` aliases in every JS/TS adapter):

### React

```tsx
import { Button, AppNavbar, StatsCard } from "@rivet-kit/react";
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
      <Button label="Deploy Cluster" variant="solid" severity="primary" size="md" icon="check" />
    </>
  );
}
```

### Vue 3

```vue
<script setup lang="ts">
import { Button, AppNavbar, StatsCard } from "@rivet-kit/vue3";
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
  <Button label="Deploy Cluster" variant="solid" severity="primary" size="md" icon="check" />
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
- **Vitest** unit, contract, and cross-framework parity tests
- **Playwright + Axe** automated WCAG 2.1 AA accessibility & functional E2E validation
- **Playwright Visual Regression** multi-viewport golden snapshot suites
- **Blackbox Consumer & SSR Suites** verifying `npm pack` tarballs and 144 pure-Node SSR component renders
- **Rust & Go Ecosystem Parity** verified via `cargo test`, `go test ./...`, and cross-language BEM assertions
- **Stryker Mutator** mutation testing across core and adapters
- **CSS Architecture Validator** ensuring self-contained tokenized styles with zero Tailwind runtime dependency
- **Release Please** for automated SemVer tags and changelogs

```bash
# Run linting across all packages and CSS validator
npm run lint

# Check code formatting
npm run format:check

# Run TypeScript typechecks across all packages
npm run typecheck

# Run all workspace tests with coverage
npm run test:ci

# Run cross-framework parity tests
npm run test:parity

# Run automated WCAG 2.1 AA accessibility & E2E tests
npm run test:a11y
npm run test:e2e

# Run blackbox consumer, bundle budget & SSR tests
npm run test:blackbox

# Run Rust & Go ecosystem parity tests
npm run test:ecosystem

# Run mutation testing
npm run test:mutation

# Build all package bundles (ESM, CJS, CSS, types)
npm run build
```

---

## 📄 License

MIT © [Rivet Kit Authors](https://github.com/rivet-kit).
