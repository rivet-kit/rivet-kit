# @rivet-kit/react

Modern, production-grade UI components and enterprise layouts for **React 18 & 19** powered by Rivet Kit.

[![React 19](https://img.shields.io/badge/React-18%20%7C%2019-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)](https://www.typescriptlang.org/)
[![WCAG 2.1 AA](https://img.shields.io/badge/A11y-WCAG%202.1%20AA-emerald)](https://www.w3.org/WAI/WCAG21/quickref/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![GitHub Packages](https://img.shields.io/badge/GitHub-Packages-orange?logo=github)](https://github.com/orgs/rivet-kit/packages)

---

## Features

- **48 Turn-key Components**: From atomic controls (`Button`, `Badge`, `InputText`) to enterprise dashboard layouts (`AppNavbar`, `AppFooter`, `DataTable`, `StatsCard`), exported with both canonical and `Rk*` aliases.
- **Self-Contained Design Tokens & Styles**: Importing `@rivet-kit/react/style.css` includes all light/dark CSS custom properties and component styles automatically with zero Tailwind dependency.
- **Strict Accessibility (WCAG 2.1 AA)**: Built-in ARIA attributes, keyboard navigation, high contrast focus rings, and automated Axe testing.
- **Interchangeable Prop Contracts**: Identical API signatures to `@rivet-kit/vue3` for seamless cross-framework knowledge transfer.
- **Strict TypeScript**: Full type-safety across all props, slots, and callbacks.
- **Extensible Icons**: Integrated `<HfIcon />` supporting SVG paths, Pictogrammers (`@mdi/js`), and global registry keys.

---

## Installation

```bash
# npm
npm install @rivet-kit/react @rivet-kit/core

# pnpm
pnpm add @rivet-kit/react @rivet-kit/core

# yarn
yarn add @rivet-kit/react @rivet-kit/core
```

---

## Setup & Styles

Import the component stylesheet in your application's entry file:

```tsx
// main.tsx or App.tsx
import "@rivet-kit/react/style.css";
```

To enable dark mode, set `data-theme="dark"` or the `.dark` class on your document root:

```html
<html data-theme="dark">
  ...
</html>
```

---

## Quick Start

### Basic Primitives (`Button` & `Card`)

```tsx
import React, { useState } from "react";
import { Button, Card, Badge } from "@rivet-kit/react";

export function UserProfile() {
  const [loading, setLoading] = useState(false);

  return (
    <Card
      title="Team Member"
      subtitle="Engineering Lead"
      footer={
        <Button
          label="Save Profile"
          variant="solid"
          severity="primary"
          size="md"
          icon="check"
          loading={loading}
          onClick={() => {
            setLoading(true);
            setTimeout(() => setLoading(false), 1000);
          }}
        />
      }
    >
      <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <span>Status:</span>
        <Badge value="Active" severity="success" size="small" />
      </div>
      <p style={{ marginTop: "0.75rem", color: "var(--color-text-muted)" }}>
        Manage access controls, notifications, and integration settings.
      </p>
    </Card>
  );
}
```

### Enterprise Layout (`AppNavbar`, `StatsCard`, & `DataTable`)

```tsx
import React from "react";
import { AppNavbar, StatsCard, DataTable, Column } from "@rivet-kit/react";

const metrics = [
  { id: 1, service: "Auth Gateway", latency: "12ms", uptime: "99.99%", status: "Healthy" },
  { id: 2, service: "Database Cluster", latency: "4ms", uptime: "100.00%", status: "Healthy" },
  { id: 3, service: "Cache Layer", latency: "1ms", uptime: "99.98%", status: "Degraded" },
];

export function Dashboard() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--color-surface-ground)" }}>
      <AppNavbar
        brandName="CloudOps"
        homeTo="/"
        locale="en"
        localeOptions={[
          { label: "English", value: "en" },
          { label: "Deutsch", value: "de" },
        ]}
        localeAriaLabel="Select Language"
        themeIcon="moon"
        themeLabel="Toggle theme"
        menuOpenLabel="Open navigation menu"
        menuCloseLabel="Close navigation menu"
      />

      <main style={{ padding: "1.5rem", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
          <StatsCard label="Total Requests" value="1.4M" icon="chartBar" color="blue" highlight />
          <StatsCard label="Error Rate" value="0.02%" icon="alert" color="green" />
          <StatsCard label="Active Nodes" value={48} icon="check" color="purple" />
        </div>

        <section style={{ marginTop: "2rem" }}>
          <h2>System Services</h2>
          <DataTable value={metrics} striped hoverable aria-label="Services status table">
            <Column field="service" header="Service Name" sortable />
            <Column field="latency" header="Avg Latency" />
            <Column field="uptime" header="Uptime SLA" />
            <Column field="status" header="Status" />
          </DataTable>
        </section>
      </main>
    </div>
  );
}
```

---

## Icon Integration

Render icons using semantic tokens, raw SVG paths, or Pictogrammers:

```tsx
import { HfIcon } from "@rivet-kit/react";
import { mdiServer } from "@mdi/js";

// Via built-in semantic name:
<HfIcon name="check" size={20} />

// Via Pictogrammers / @mdi/js path:
<HfIcon path={mdiServer} size={24} className="text-primary" />
```

---

## Testing & Portalled Overlays

`Dialog`, `Drawer`, `MultiSelect`, and `DataTable` filter popovers portal their overlay surfaces into `document.body` by default (`teleport={true}`) so they are never clipped by `overflow: hidden` ancestors.

In React Testing Library unit tests, either query `document.body` (e.g. `screen.getByRole("listbox")`) or pass `teleport={false}` to keep the panel inside the rendered container:

```tsx
<MultiSelect options={opts} value={selected} onChange={setSelected} teleport={false} />
```

For multi-value selection, always use `<MultiSelect>` (with `display="chip"`, `showClear`, and WAI-ARIA keyboard navigation) rather than `<Select multiple>`.

### Range Slider & Custom DataTable Sorting

```tsx
import { Slider, DataTable, Column } from "@rivet-kit/react";

<Slider
  range
  min={100}
  max={250}
  value={[140, 215]}
  minAriaLabel="Minimum temperature"
  maxAriaLabel="Maximum temperature"
  onChange={setRange}
/>;

<DataTable value={rows} sortField="name" sortOrder={1} onSort={handleSort}>
  <Column field="name" header="Name" sortable sortValue={(row) => row.name.toLowerCase()} />
  <Column field="score" header="Score" sortable sortFunction={(a, b) => a.score - b.score} />
</DataTable>;
```

---

## Quality Assurance

- **Unit & Integration**: Vitest + React Testing Library
- **Visual Regression**: Playwright multi-viewport golden snapshot suites
- **Accessibility**: Playwright + `@axe-core/playwright` WCAG 2.1 AA automated auditing
- **Mutation Testing**: Stryker Mutator on `@rivet-kit/core` utilities (`>= 85%` gate)

---

## License

MIT © [Rivet Kit Authors](https://github.com/rivet-kit)
