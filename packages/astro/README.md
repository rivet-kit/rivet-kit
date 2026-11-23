# @rivet-kit/astro

Production-ready zero-JS server-rendered Astro components powered by Rivet Kit.

[![Astro](https://img.shields.io/badge/Astro-4%2B%20%7C%205%2B%20%7C%207%2B-purple?logo=astro)](https://astro.build/)
[![TypeScript 7](https://img.shields.io/badge/TypeScript-7.0.2-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)

---

## Overview

`@rivet-kit/astro` provides all 48 Rivet Kit components as pure zero-JS server-rendered `.astro` templates (with `Rk*` aliases), utilizing Rivet Kit's self-contained CSS design tokens and layout primitives.

### Features

- Complete 48-component catalog with zero client JavaScript by default
- Self-contained stylesheet via `@rivet-kit/astro/style.css` (includes light & dark tokens)
- Seamless composition with interactive React, Vue 3, Svelte 5, or SolidJS islands

---

## Installation

```bash
npm install @rivet-kit/astro @rivet-kit/core
```

---

## Usage

```astro
---
import { Button, Card, Badge } from "@rivet-kit/astro";
import "@rivet-kit/astro/style.css";
---

<Card title="Astro Server Component" subtitle="Zero Client JS">
  <p>Rendered at request or build time on the server.</p>
  <Badge value="SSR Ready" severity="success" />

  <div slot="footer">
    <Button label="Read Documentation" variant="outlined" severity="secondary" size="md" href="/docs" />
  </div>
</Card>
```

---

## License

MIT © [Rivet Kit Authors](https://github.com/rivet-kit)
