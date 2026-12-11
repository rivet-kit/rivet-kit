# @rivet-kit/core

Universal design tokens, component type contracts, theme styles, and icon registry for the **Rivet Kit** UI ecosystem.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![GitHub Packages](https://img.shields.io/badge/GitHub-Packages-orange?logo=github)](https://github.com/orgs/rivet-kit/packages)

---

## Overview

`@rivet-kit/core` is the framework-agnostic bedrock of Rivet Kit. It defines:

1. **Design Tokens & Theme System**: High-contrast, WCAG 2.1 AA compliant CSS custom properties (`--hf-*`) with automatic light/dark switching and preset generators.
2. **Component Type Specifications**: 48 strictly typed component contracts with comprehensive TSDoc descriptions, default values, and event signatures.
3. **Global Icon Registry**: Extensible SVG path registry with built-in semantic icon mapping and native support for Pictogrammers (`@mdi/js`, Memory), Lucide, and custom vector sets.
4. **Compiled Stylesheets**: Clean, tokenized CSS bundles for standalone consumption or framework integration.

---

## Installation

```bash
# npm
npm install @rivet-kit/core

# pnpm
pnpm add @rivet-kit/core

# yarn
yarn add @rivet-kit/core
```

---

## CSS Theme & Styles

Rivet Kit styling is built on open CSS custom properties. Import the tokens and styles directly into your application root:

```ts
// In your application entry point (e.g., main.ts, index.tsx, App.vue)
import "@rivet-kit/core/theme.css";
import "@rivet-kit/core/style.css";
```

Or via CSS `@import`:

```css
@import "@rivet-kit/core/theme.css";
@import "@rivet-kit/core/style.css";
```

### Dark Mode

Dark mode is activated automatically by adding `data-theme="dark"` or the `.dark` class to the `<html>` or `<body>` element:

```html
<!-- Data attribute toggle -->
<html data-theme="dark">
  ...
</html>

<!-- Class toggle -->
<html class="dark">
  ...
</html>
```

### Core Design Tokens

All tokens are scoped under `--hf-*` and can be customized or overridden in CSS:

```css
:root {
  --hf-primary: #10b981;
  --hf-primary-hover: #059669;
  --hf-radius-md: 0.5rem;
  --hf-font-sans: "Inter Variable", system-ui, sans-serif;
}
```

---

## Component Type Contracts

Every Rivet Kit component adheres to a canonical interface exported from `@rivet-kit/core`. Adapters (React, Vue 3, Svelte, etc.) implement these contracts without divergence:

```ts
import type {
  ButtonProps,
  CardProps,
  DataTableProps,
  StatsCardProps,
  AppNavbarProps,
} from "@rivet-kit/core";

const buttonConfig: ButtonProps = {
  label: "Submit Order",
  variant: "primary",
  size: "md",
  icon: "check",
  disabled: false,
};
```

---

## Icon Registry & Pictogrammers Integration

`@rivet-kit/core` includes an extensible icon registry that eliminates the need for heavyweight icon font bundles or ad-hoc SVG imports.

### 1. Register Icons Globally

Register icons once during application startup:

```ts
import { registerIcons } from "@rivet-kit/core";
import { mdiRocketLaunch, mdiAccount, mdiAlertCircle } from "@mdi/js";

registerIcons({
  "mdi:rocket": mdiRocketLaunch,
  "mdi:account": mdiAccount,
  "mdi:alert": mdiAlertCircle,
  "custom:logo": {
    path: "M10 10 H20 V20 H10 Z",
    viewBox: "0 0 32 32",
  },
});
```

### 2. Query Registered or Built-in Icons

```ts
import { BUILTIN_GLYPHS, getRegisteredIcon, isBuiltinGlyph } from "@rivet-kit/core";

const customIcon = getRegisteredIcon("mdi:rocket");
if (customIcon) {
  console.log(customIcon.path, customIcon.viewBox);
}

if (isBuiltinGlyph("check")) {
  console.log(BUILTIN_GLYPHS.check);
}
```

---

## Theme Preset & Runtime Utilities

Programmatically read the Rivet Kit theme preset, toggle dark mode, or manage framework-agnostic toasts:

```ts
import { rivetPreset } from "@rivet-kit/core/theme";
import { applyTheme, toggleTheme, initTheme, createToastStore } from "@rivet-kit/core";

console.log(rivetPreset.semantic.primary);
initTheme("system");
toggleTheme();

const toastStore = createToastStore();
const id = toastStore.add({ severity: "success", summary: "Saved", life: 3500 });
toastStore.pause(id);
toastStore.resume(id);
```

---

## Exports Map

| Subpath        | Output      | Contents                                             |
| :------------- | :---------- | :--------------------------------------------------- |
| `.`            | ESM/CJS/DTS | Icon registry, types, component contracts, utilities |
| `./theme`      | ESM/CJS/DTS | Theme preset and semantic token definitions          |
| `./icons`      | ESM/CJS/DTS | Icon registry, icon map, 48 built-in vector glyphs   |
| `./components` | ESM/CJS/DTS | 48 canonical component prop & event interfaces       |
| `./theme.css`  | CSS         | Core design token variables (`--hf-*`)               |
| `./style.css`  | CSS         | Compiled utility and component stylesheet            |

---

## License

MIT © [Rivet Kit Authors](https://github.com/rivet-kit)
