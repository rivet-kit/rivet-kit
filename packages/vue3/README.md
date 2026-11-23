# @rivet-kit/vue3

Modern, production-grade UI components and enterprise layouts for **Vue 3** powered by Rivet Kit.

[![Vue 3](https://img.shields.io/badge/Vue-3.5%2B-emerald?logo=vuedotjs)](https://vuejs.org/)
[![TypeScript 7](https://img.shields.io/badge/TypeScript-7.0.2-blue?logo=typescript)](https://www.typescriptlang.org/)
[![WCAG 2.1 AA](https://img.shields.io/badge/A11y-WCAG%202.1%20AA-emerald)](https://www.w3.org/WAI/WCAG21/quickref/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![GitHub Packages](https://img.shields.io/badge/GitHub-Packages-orange?logo=github)](https://github.com/orgs/rivet-kit/packages)

---

## Features

- **48 Turn-key Components**: Full suite of UI primitives (`Button`, `Card`, `Badge`, `Dialog`) and layout components (`AppNavbar`, `AppFooter`, `DataTable`, `StatsCard`), exported with both canonical and `Rk*` aliases.
- **Self-Contained Design Tokens & Styles**: Importing `@rivet-kit/vue3/style.css` bundles light/dark CSS custom properties and component styles automatically with zero Tailwind dependency.
- **Strict Accessibility (WCAG 2.1 AA)**: Built-in ARIA attributes, semantic markup, keyboard interaction patterns, and zero Axe-core violations.
- **Interchangeable Prop Contracts**: 100% API parity with `@rivet-kit/react`.
- **First-Class Vue 3 DX**: Native `<script setup>` support, typed `v-model` bindings, scoped slots, and TypeScript 7 `vue-tsc` compatibility.
- **Extensible Icons**: `<HfIcon />` with built-in semantic names, Pictogrammers (`@mdi/js`), and global registry support.

---

## Installation

```bash
# npm
npm install @rivet-kit/vue3 @rivet-kit/core

# pnpm
pnpm add @rivet-kit/vue3 @rivet-kit/core

# yarn
yarn add @rivet-kit/vue3 @rivet-kit/core
```

---

## Setup & Styles

Import the component stylesheet in your application's entry file:

```ts
// main.ts
import { createApp } from "vue";
import App from "./App.vue";
import "@rivet-kit/vue3/style.css";

const app = createApp(App);
app.mount("#app");
```

To toggle dark mode, apply `data-theme="dark"` or the `.dark` class to your `<html>` element:

```html
<html data-theme="dark">
  ...
</html>
```

---

## Quick Start

### Basic Primitives (`Button` & `Card`)

```vue
<script setup lang="ts">
import { ref } from "vue";
import { Button, Card, Badge } from "@rivet-kit/vue3";

const isSubmitting = ref(false);

function handleSubmit() {
  isSubmitting.value = true;
  setTimeout(() => {
    isSubmitting.value = false;
  }, 1000);
}
</script>

<template>
  <Card title="Account Settings" subtitle="Personal Profile">
    <div style="display: flex; gap: 0.5rem; align-items: center">
      <span>Plan:</span>
      <Badge value="Enterprise" severity="info" size="small" />
    </div>

    <p style="margin-top: 0.75rem; color: var(--color-text-muted)">
      Update your contact information and manage security credentials.
    </p>

    <template #footer>
      <Button
        label="Save Changes"
        variant="solid"
        severity="primary"
        size="md"
        icon="check"
        :loading="isSubmitting"
        @click="handleSubmit"
      />
    </template>
  </Card>
</template>
```

### Form Controls with `v-model`

```vue
<script setup lang="ts">
import { ref } from "vue";
import { InputText, Checkbox, ToggleSwitch, Button } from "@rivet-kit/vue3";

const email = ref("");
const rememberMe = ref(false);
const notifications = ref(true);
</script>

<template>
  <form @submit.prevent>
    <InputText v-model="email" placeholder="you@domain.com" type="email" required />

    <div style="margin-top: 1rem; display: flex; flex-direction: column; gap: 0.75rem">
      <label><Checkbox v-model="rememberMe" /> Remember this device</label>
      <ToggleSwitch v-model="notifications" aria-label="Enable push alerts" />
    </div>

    <Button label="Sign In" variant="solid" severity="primary" style="margin-top: 1.5rem" />
  </form>
</template>
```

### Enterprise Layout (`AppNavbar`, `StatsCard`, & `DataTable`)

```vue
<script setup lang="ts">
import { ref } from "vue";
import { AppNavbar, StatsCard, DataTable, Column } from "@rivet-kit/vue3";

const services = ref([
  { id: 1, name: "API Gateway", latency: "14ms", uptime: "99.99%", status: "Optimal" },
  { id: 2, name: "Storage Engine", latency: "6ms", uptime: "100.00%", status: "Optimal" },
  { id: 3, name: "Search Index", latency: "22ms", uptime: "99.95%", status: "Warning" },
]);
</script>

<template>
  <div style="min-height: 100vh; background: var(--color-surface-ground)">
    <AppNavbar
      brand-name="CloudOps"
      home-to="/"
      locale="en"
      :locale-options="[{ label: 'English', value: 'en' }]"
      locale-aria-label="Language selector"
      theme-icon="moon"
      theme-label="Toggle theme"
      menu-open-label="Open menu"
      menu-close-label="Close menu"
    />

    <main style="padding: 1.5rem; max-width: 1200px; margin: 0 auto">
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem">
        <StatsCard label="API Throughput" value="1.8M" icon="chartBar" color="blue" highlight />
        <StatsCard label="Average Latency" value="14ms" icon="check" color="green" />
        <StatsCard label="Active Alerts" :value="1" icon="alert" color="orange" />
      </div>

      <section style="margin-top: 2rem">
        <h2>Infrastructure Health</h2>
        <DataTable :value="services" striped hoverable aria-label="Services table">
          <Column field="name" header="Service" sortable />
          <Column field="latency" header="Latency" />
          <Column field="uptime" header="Uptime SLA" />
          <Column field="status" header="Health" />
        </DataTable>
      </section>
    </main>
  </div>
</template>
```

---

## Icon Integration

```vue
<script setup lang="ts">
import { HfIcon } from "@rivet-kit/vue3";
import { mdiDatabase } from "@mdi/js";
</script>

<template>
  <!-- Via built-in semantic name -->
  <HfIcon name="check" size="20" />

  <!-- Via Pictogrammers / @mdi/js path -->
  <HfIcon :path="mdiDatabase" size="24" class="text-primary" />
</template>
```

---

## Testing & Quality Assurance

- **Unit & Component Testing**: Vitest + `@vue/test-utils` (94%+ statement coverage across 280+ tests)
- **Type Checking**: Clean `vue-tsc` verification with TypeScript 7
- **Linting**: OxLint with zero warnings policy
- **Accessibility**: Playwright + Axe WCAG 2.1 AA automated auditing

---

## License

MIT © [Rivet Kit Authors](https://github.com/rivet-kit)
