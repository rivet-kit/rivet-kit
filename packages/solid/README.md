# @rivet-kit/solid

Universal SolidJS components powered by Rivet Kit.

> [!WARNING]
> **Experimental Adapter**: `@rivet-kit/solid` is currently quarantined and under active development. For production applications, please use [`@rivet-kit/react`](../react) or [`@rivet-kit/vue3`](../vue3).

[![SolidJS](https://img.shields.io/badge/SolidJS-1.9%2B-blue?logo=solid)](https://www.solidjs.com/)
[![TypeScript 7](https://img.shields.io/badge/TypeScript-7.0.2-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)

---

## Overview

`@rivet-kit/solid` brings fine-grained reactive primitives to SolidJS applications, backed by the universal design tokens and component contracts of `@rivet-kit/core`.

### Features

- Fine-grained reactivity without virtual DOM overhead
- Native design token integration via `@rivet-kit/core/theme.css`
- Canonical prop signatures matching React and Vue 3 adapters

---

## Preview Usage (Development)

```tsx
import { createSignal } from "solid-js";
import { Button, Card, Badge } from "@rivet-kit/solid";
import "@rivet-kit/core/theme.css";
import "@rivet-kit/core/style.css";

export function Counter() {
  const [count, setCount] = createSignal(0);

  return (
    <Card title="SolidJS Counter" subtitle="Experimental Adapter">
      <p>Current count: {count()}</p>
      <Badge label={count() > 0 ? "Active" : "Idle"} variant="info" />

      <div style={{ "margin-top": "1rem" }}>
        <Button
          label="Increment"
          variant="primary"
          size="md"
          onClick={() => setCount((c) => c + 1)}
        />
      </div>
    </Card>
  );
}
```

---

## Roadmap

Tracking under **PLAN-007** of the Rivet Kit roadmap:

- Reactive signal integration across all 45+ UI controls
- Unit test coverage matching Vue 3 and React suites
- Fine-grained reactivity benchmarks

---

## License

MIT © [Rivet Kit Authors](https://github.com/rivet-kit)
