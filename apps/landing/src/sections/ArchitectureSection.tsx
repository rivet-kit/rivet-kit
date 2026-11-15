// @ts-nocheck
import React from "react";
import { Tabs, Tab, TabPanels, TabPanel } from "@rivet-kit/react";
import type { SupportedFramework } from "./HeroSection";

export interface ArchitectureSectionProps {
  activeCodeTab: string | number;
  setActiveCodeTab: (tab: string | number) => void;
  setActiveFramework: (fw: SupportedFramework) => void;
}

export const ArchitectureSection: React.FC<ArchitectureSectionProps> = ({
  activeCodeTab,
  setActiveCodeTab,
  setActiveFramework,
}) => {
  return (
    <section id="architecture" className="container py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">One Shared Contract. Zero API Drift.</h2>
        <p className="text-[var(--text-secondary)] max-w-xl mx-auto">
          Switch between React and Vue 3 without touching your props, token names, or component
          logic.
        </p>
      </div>

      <div className="max-w-3xl mx-auto glass-panel p-6">
        <Tabs
          value={activeCodeTab}
          defaultValue="react"
          onValueChange={(val) => {
            setActiveCodeTab(val);
            if (val === "react") setActiveFramework("react");
            else if (val === "vue") setActiveFramework("vue3");
          }}
        >
          <div className="flex border-b border-emerald-500/20 mb-4">
            <Tab value="react">React Component</Tab>
            <Tab value="vue">Vue 3 Component</Tab>
            <Tab value="core">@rivet-kit/core Specification</Tab>
          </div>
          <TabPanels>
            <TabPanel value="react">
              <pre className="p-4 rounded-xl bg-black/60 font-mono text-sm text-emerald-300 overflow-x-auto leading-relaxed">
                {`import { Button, StatsCard, Card } from "@rivet-kit/react";

export function ClusterNode() {
  return (
    <Card title="Cluster Node" subtitle="Target: AWS | HA: Active">
      <StatsCard label="Allocation" value="94%" icon="chartBar" color="green" highlight />
      <Button label="Scale Out" variant="primary" size="md" icon="check" />
    </Card>
  );
}`}
              </pre>
            </TabPanel>
            <TabPanel value="vue">
              <pre className="p-4 rounded-xl bg-black/60 font-mono text-sm text-emerald-300 overflow-x-auto leading-relaxed">
                {`<script setup lang="ts">
import { Button, StatsCard, Card } from "@rivet-kit/vue3";
</script>

<template>
  <Card title="Cluster Node" subtitle="Target: AWS | HA: Active">
    <StatsCard label="Allocation" value="94%" icon="chartBar" color="green" highlight />
    <Button label="Scale Out" variant="primary" size="md" icon="check" />
  </Card>
</template>`}
              </pre>
            </TabPanel>
            <TabPanel value="core">
              <pre className="p-4 rounded-xl bg-black/60 font-mono text-sm text-emerald-300 overflow-x-auto leading-relaxed">
                {`// packages/core/src/components/button.types.ts
export interface BaseButtonProps {
  label?: string;
  variant?: "primary" | "secondary" | "success" | "danger" | "ghost";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  loading?: boolean;
  disabled?: boolean;
}

// packages/core/src/components/card.types.ts
export interface BaseCardProps<TContent = string | number | boolean | null | undefined> {
  title?: string | TContent;
  subtitle?: string | TContent;
  header?: string | TContent;
  footer?: string | TContent;
}`}
              </pre>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </div>
    </section>
  );
};
