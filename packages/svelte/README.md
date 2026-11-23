# @rivet-kit/svelte

Production-ready Svelte 5 runes UI components and enterprise primitives powered by Rivet Kit.

[![Svelte 5](https://img.shields.io/badge/Svelte-5-orange?logo=svelte)](https://svelte.dev/)
[![TypeScript 7](https://img.shields.io/badge/TypeScript-7.0.2-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)

---

## Overview

`@rivet-kit/svelte` provides 48 native Svelte 5 rune-powered components implementing canonical Rivet Kit primitives, consuming self-contained design tokens, component CSS, and icon contracts from `@rivet-kit/core`.

### Features

- All 48 Rivet Kit components (`Accordion` through `Toolbar`) plus `Rk*` aliases
- Native Svelte 5 `$props()`, `$bindable()`, `$state()`, and `$derived()` architecture
- Self-contained stylesheet via `@rivet-kit/svelte/style.css` (includes light & dark tokens)
- Universal prop conventions matching React, Vue 3, Astro, and SolidJS adapters

---

## Installation

```bash
npm install @rivet-kit/svelte @rivet-kit/core
```

---

## Usage

```svelte
<script lang="ts">
  import { Button, Card, Badge } from "@rivet-kit/svelte";
  import "@rivet-kit/svelte/style.css";

  let count = $state(0);
</script>

<Card title="Svelte Counter" subtitle="Native Svelte 5 Runes">
  <p>Current count: {count}</p>
  <Badge value={count > 0 ? "Positive" : "Zero"} severity="info" />

  {#snippet footer()}
    <Button
      label="Increment"
      variant="solid"
      severity="primary"
      size="md"
      onclick={() => count++}
    />
  {/snippet}
</Card>
```

---

## License

MIT © [Rivet Kit Authors](https://github.com/rivet-kit)
