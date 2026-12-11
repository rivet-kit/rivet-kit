import React from "react";
import { Tabs, Tab, TabPanels, TabPanel } from "@rivet-kit/react";
import type { SupportedFramework } from "./HeroSection";

/** Props for {@link ArchitectureSection}. */
export interface ArchitectureSectionProps {
  activeCodeTab: string | number;
  setActiveCodeTab: (tab: string | number) => void;
  setActiveFramework: (fw: SupportedFramework) => void;
}

/**
 * Multi-framework architecture section showing equivalent code snippets across all 7 target ecosystems.
 */
export const ArchitectureSection: React.FC<ArchitectureSectionProps> = ({
  activeCodeTab,
  setActiveCodeTab,
  setActiveFramework,
}) => {
  return (
    <section id="architecture" className="container py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">
          One Shared Contract. Seven Output Targets. Zero API Drift.
        </h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
          Switch between React, Vue 3, Svelte 5, Astro, Solid, Rust, or Go without rewriting your
          token names, CSS classes, or component contracts.
        </p>
      </div>

      <div className="max-w-4xl mx-auto glass-panel p-6">
        <Tabs
          value={activeCodeTab}
          defaultValue="react"
          onValueChange={(val) => {
            setActiveCodeTab(val);
            if (val === "react") setActiveFramework("react");
            else if (val === "vue") setActiveFramework("vue3");
            else if (val === "svelte") setActiveFramework("svelte");
            else if (val === "astro") setActiveFramework("astro");
            else if (val === "solid") setActiveFramework("solid");
            else if (val === "rust") setActiveFramework("rust");
            else if (val === "go") setActiveFramework("go");
          }}
        >
          <div className="flex flex-wrap border-b border-emerald-500/20 mb-4 gap-1">
            <Tab value="react">React</Tab>
            <Tab value="vue">Vue 3</Tab>
            <Tab value="svelte">Svelte 5</Tab>
            <Tab value="astro">Astro</Tab>
            <Tab value="solid">SolidJS</Tab>
            <Tab value="rust">Rust (Cargo)</Tab>
            <Tab value="go">Go (pkg)</Tab>
            <Tab value="core">Core Spec</Tab>
          </div>
          <TabPanels>
            <TabPanel value="react">
              <pre className="p-4 rounded-xl bg-black/60 font-mono text-xs md:text-sm text-emerald-300 overflow-x-auto leading-relaxed">
                {`import { Button, StatsCard, Card, Badge } from "@rivet-kit/react";
import "@rivet-kit/react/style.css";

export function ClusterNode() {
  return (
    <Card title="Cluster Node" subtitle="Target: AWS us-east-1 | HA: Active">
      <div className="flex items-center gap-2 mb-4">
        <Badge value="ONLINE" severity="success" />
        <StatsCard label="CPU Allocation" value="94.2%" icon="chartBar" color="green" highlight />
      </div>
      <Button label="Scale Out" variant="solid" severity="primary" size="md" icon="check" />
    </Card>
  );
}`}
              </pre>
            </TabPanel>

            <TabPanel value="vue">
              <pre className="p-4 rounded-xl bg-black/60 font-mono text-xs md:text-sm text-emerald-300 overflow-x-auto leading-relaxed">
                {`<script setup lang="ts">
import { Button, StatsCard, Card, Badge } from "@rivet-kit/vue3";
import "@rivet-kit/vue3/style.css";
</script>

<template>
  <Card title="Cluster Node" subtitle="Target: AWS us-east-1 | HA: Active">
    <div class="flex items-center gap-2 mb-4">
      <Badge value="ONLINE" severity="success" />
      <StatsCard label="CPU Allocation" value="94.2%" icon="chartBar" color="green" highlight />
    </div>
    <Button label="Scale Out" variant="solid" severity="primary" size="md" icon="check" />
  </Card>
</template>`}
              </pre>
            </TabPanel>

            <TabPanel value="svelte">
              <pre className="p-4 rounded-xl bg-black/60 font-mono text-xs md:text-sm text-emerald-300 overflow-x-auto leading-relaxed">
                {`<script lang="ts">
  import { Button, StatsCard, Card, Badge } from "@rivet-kit/svelte";
  import "@rivet-kit/svelte/style.css";
</script>

<Card title="Cluster Node" subtitle="Target: AWS us-east-1 | HA: Active">
  <div class="flex items-center gap-2 mb-4">
    <Badge value="ONLINE" severity="success" />
    <StatsCard label="CPU Allocation" value="94.2%" icon="chartBar" color="green" highlight />
  </div>
  <Button label="Scale Out" variant="solid" severity="primary" size="md" icon="check" />
</Card>`}
              </pre>
            </TabPanel>

            <TabPanel value="astro">
              <pre className="p-4 rounded-xl bg-black/60 font-mono text-xs md:text-sm text-emerald-300 overflow-x-auto leading-relaxed">
                {`---
import { Button, StatsCard, Card, Badge } from "@rivet-kit/astro";
import "@rivet-kit/astro/style.css";
---

<Card title="Cluster Node" subtitle="Target: AWS us-east-1 | HA: Active">
  <div class="flex items-center gap-2 mb-4">
    <Badge value="ONLINE" severity="success" />
    <StatsCard label="CPU Allocation" value="94.2%" icon="chartBar" color="green" highlight />
  </div>
  <Button label="Scale Out" variant="solid" severity="primary" size="md" icon="check" />
</Card>`}
              </pre>
            </TabPanel>

            <TabPanel value="solid">
              <pre className="p-4 rounded-xl bg-black/60 font-mono text-xs md:text-sm text-emerald-300 overflow-x-auto leading-relaxed">
                {`import { Button, StatsCard, Card, Badge } from "@rivet-kit/solid";
import "@rivet-kit/solid/style.css";

export function ClusterNode() {
  return (
    <Card title="Cluster Node" subtitle="Target: AWS us-east-1 | HA: Active">
      <div class="flex items-center gap-2 mb-4">
        <Badge value="ONLINE" severity="success" />
        <StatsCard label="CPU Allocation" value="94.2%" icon="chartBar" color="green" highlight />
      </div>
      <Button label="Scale Out" variant="solid" severity="primary" size="md" icon="check" />
    </Card>
  );
}`}
              </pre>
            </TabPanel>

            <TabPanel value="rust">
              <pre className="p-4 rounded-xl bg-black/60 font-mono text-xs md:text-sm text-emerald-300 overflow-x-auto leading-relaxed">
                {`// Cargo.toml -> rivet-kit = { path = "crates/rivet-kit" }
use rivet_kit::components::{Button, ButtonVariant, ButtonSeverity, ButtonSize, Badge, BadgeSeverity};
use rivet_kit::icons::render_svg;
use rivet_kit::css::THEME_CSS;

pub fn render_server_side() -> String {
    let btn = Button {
        label: "Scale Out".into(),
        variant: ButtonVariant::Solid,
        severity: ButtonSeverity::Primary,
        size: ButtonSize::Md,
        icon: Some("check".into()),
        ..Default::default()
    };
    let badge = Badge {
        value: "ONLINE".into(),
        severity: BadgeSeverity::Success,
        ..Default::default()
    };
    format!("<div class=\\"hf-card rk-card\\">{} {}</div>", badge.render(), btn.render())
}`}
              </pre>
            </TabPanel>

            <TabPanel value="go">
              <pre className="p-4 rounded-xl bg-black/60 font-mono text-xs md:text-sm text-emerald-300 overflow-x-auto leading-relaxed">
                {`// go.mod -> github.com/rivet-kit/rivet-kit/pkg/rivetkit
package main

import (
    "fmt"
    "github.com/rivet-kit/rivet-kit/pkg/rivetkit"
)

func main() {
    btn := rivetkit.Button{
        Label:    "Scale Out",
        Variant:  rivetkit.ButtonVariantSolid,
        Severity: rivetkit.ButtonSeverityPrimary,
        Size:     rivetkit.ButtonSizeMd,
        Icon:     "check",
    }
    badge := rivetkit.Badge{
        Value:    "ONLINE",
        Severity: rivetkit.BadgeSeveritySuccess,
    }
    // Emits universal dual BEM markup (.hf-btn .rk-btn)
    fmt.Printf("<div class=\\"hf-card rk-card\\">%s %s</div>\\n", badge.RenderHTML(), btn.RenderHTML())
}`}
              </pre>
            </TabPanel>

            <TabPanel value="core">
              <pre className="p-4 rounded-xl bg-black/60 font-mono text-xs md:text-sm text-emerald-300 overflow-x-auto leading-relaxed">
                {`// Canonical contracts in @rivet-kit/core
export interface BaseButtonProps {
  label?: string;
  variant?: "solid" | "outlined" | "ghost" | "link" | "text";
  severity?: "primary" | "secondary" | "success" | "info" | "warn" | "danger" | "contrast";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  loading?: boolean;
  disabled?: boolean;
  icon?: string;
}

// 779 defined CSS classes enforcing dual BEM:
// .hf-btn.rk-btn.hf-btn--solid.hf-btn--primary
// Guaranteed zero Tailwind runtime requirement.`}
              </pre>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </div>
    </section>
  );
};
