# @rivet-kit/astro

Universal Astro components powered by Rivet Kit.

> [!WARNING]
> **Experimental Adapter**: `@rivet-kit/astro` is currently quarantined and under active development. For production applications, please use [`@rivet-kit/react`](../react) or [`@rivet-kit/vue3`](../vue3).

[![Astro](https://img.shields.io/badge/Astro-5%2B-purple?logo=astro)](https://astro.build/)
[![TypeScript 7](https://img.shields.io/badge/TypeScript-7.0.2-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)

---

## Overview

`@rivet-kit/astro` provides zero-JS server-rendered components for Astro sites, utilizing Rivet Kit design tokens and layout primitives.

### Features

- Pure SSR components with zero client JavaScript by default
- Universal styling through `@rivet-kit/core/theme.css`
- Seamless composition with client-hydrated React or Vue 3 Rivet Kit components

---

## Preview Usage (Development)

```astro
---
import { Button, Card, Badge } from "@rivet-kit/astro";
import "@rivet-kit/core/theme.css";
import "@rivet-kit/core/style.css";
---

<Card title="Astro Server Component" subtitle="Zero Client JS">
  <p>Rendered at request or build time on the server.</p>
  <Badge label="SSR Ready" variant="success" />

  <div slot="footer">
    <Button label="Read Documentation" variant="secondary" size="md" href="/docs" />
  </div>
</Card>
```

---

## Roadmap

Tracking under **PLAN-007** of the Rivet Kit roadmap:

- Full SSR component catalogue completion
- Integration fixtures and visual snapshot tests
- Type-safe frontmatter interfaces matching `@rivet-kit/core` contracts

---

## License

MIT © [Rivet Kit Authors](https://github.com/rivet-kit)
