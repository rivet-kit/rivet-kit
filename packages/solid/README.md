# @rivet-kit/solid

Production-ready SolidJS components powered by Rivet Kit with full client & Node SSR support.

[![SolidJS](https://img.shields.io/badge/SolidJS-1.9%2B-blue?logo=solid)](https://www.solidjs.com/)
[![TypeScript 7](https://img.shields.io/badge/TypeScript-7.0.2-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)

---

## Overview

`@rivet-kit/solid` brings all 48 Rivet Kit UI primitives and enterprise layouts to SolidJS applications (with dedicated browser + Node SSR ESM/CJS bundles), backed by the universal design tokens and component contracts of `@rivet-kit/core`.

### Features

- Fine-grained reactivity without virtual DOM overhead across all 48 components (plus `Rk*` aliases)
- Self-contained stylesheet via `@rivet-kit/solid/style.css` (includes light & dark tokens)
- Verified Node SSR (`dist/server.js` & `dist/server.cjs`) for SolidStart and server rendering
- Canonical prop signatures matching React, Vue 3, Svelte 5, and Astro adapters

---

## Installation

```bash
npm install @rivet-kit/solid @rivet-kit/core
```

---

## Usage

```tsx
import { createSignal } from "solid-js";
import { Button, Card, Badge } from "@rivet-kit/solid";
import "@rivet-kit/solid/style.css";

export function Counter() {
  const [count, setCount] = createSignal(0);

  return (
    <Card title="SolidJS Counter" subtitle="Fine-Grained Reactivity">
      <p>Current count: {count()}</p>
      <Badge value={count() > 0 ? "Active" : "Idle"} severity="info" />

      <div style={{ "margin-top": "1rem" }}>
        <Button
          label="Increment"
          variant="solid"
          severity="primary"
          size="md"
          onClick={() => setCount((c) => c + 1)}
        />
      </div>
    </Card>
  );
}
```

---

## License

MIT © [Rivet Kit Authors](https://github.com/rivet-kit)
