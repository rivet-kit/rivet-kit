# @rivet-kit/svelte

Universal Svelte components powered by Rivet Kit.

> [!WARNING]
> **Experimental Adapter**: `@rivet-kit/svelte` is currently under active modernization for Svelte 5 runes (`$state`, `$props`) and is quarantined from production releases. For production applications, please use [`@rivet-kit/react`](../react) or [`@rivet-kit/vue3`](../vue3).

[![Svelte 5](https://img.shields.io/badge/Svelte-5-orange?logo=svelte)](https://svelte.dev/)
[![TypeScript 7](https://img.shields.io/badge/TypeScript-7.0.2-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)

---

## Overview

`@rivet-kit/svelte` provides Svelte component implementations of canonical Rivet Kit primitives, consuming design tokens and contracts from `@rivet-kit/core`.

### Features

- Native Svelte 5 component architecture
- Consistent design tokens via `@rivet-kit/core/theme.css`
- Universal prop conventions matching React and Vue 3 adapters
- Clean zero-dependency build setup

---

## Preview Usage (Development)

```svelte
<script lang="ts">
  import { Button, Card, Badge } from "@rivet-kit/svelte";
  import "@rivet-kit/core/theme.css";
  import "@rivet-kit/core/style.css";

  let count = $state(0);
</script>

<Card title="Svelte Counter" subtitle="Experimental Component">
  <p>Current count: {count}</p>
  <Badge label={count > 0 ? "Positive" : "Zero"} variant="info" />

  {#snippet footer()}
    <Button
      label="Increment"
      variant="primary"
      size="md"
      onclick={() => count++}
    />
  {/snippet}
</Card>
```

---

## Roadmap & Parity

Tracking and modernization work is active under **PLAN-007** of the Rivet Kit roadmap:

- Upgrade all legacy Svelte 4 slot patterns to Svelte 5 snippets
- Adopt `$props()` and `$state()` runes across all 45+ components
- Establish 100% test parity with Vue and React suites

---

## License

MIT © [Rivet Kit Authors](https://github.com/rivet-kit)
