import React from "react";
import {
  Button,
  Badge,
  Tag,
  Avatar,
  Card,
  InputText,
  Select,
  ToggleSwitch,
  Slider,
  Rating,
  HfIcon,
} from "@rivet-kit/react";
import type { SupportedFramework } from "./HeroSection";

export interface PlaygroundSectionProps {
  activeFramework: SupportedFramework;
  setActiveFramework: (fw: SupportedFramework) => void;
  setActiveCodeTab: (tab: string | number) => void;
  demoInput: string;
  setDemoInput: (val: string) => void;
  demoSelect: string;
  setDemoSelect: (val: string) => void;
  demoSwitch: boolean;
  setDemoSwitch: (val: boolean) => void;
  demoSlider: number;
  setDemoSlider: (val: number) => void;
  demoRating: number;
  setDemoRating: (val: number) => void;
  showDemoToast: () => void;
}

export const PlaygroundSection: React.FC<PlaygroundSectionProps> = ({
  activeFramework,
  setActiveFramework,
  setActiveCodeTab,
  demoInput,
  setDemoInput,
  demoSelect,
  setDemoSelect,
  demoSwitch,
  setDemoSwitch,
  demoSlider,
  setDemoSlider,
  demoRating,
  setDemoRating,
  showDemoToast,
}) => {
  return (
    <section id="playground" className="container py-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Interactive Component Playground</h2>
        <p className="text-[var(--text-secondary)] max-w-xl mx-auto">
          Test real Rivet Kit primitives live. Toggle frameworks to verify identical props and
          behavior.
        </p>
      </div>

      {/* Framework Switcher Header */}
      <div className="glass-panel max-w-5xl mx-auto mb-8 p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Tag value={`Active Package: @rivet-kit/${activeFramework}`} severity="success" rounded />
          <span className="text-sm text-[var(--text-secondary)]">
            {activeFramework === "react"
              ? "Live React JSX component powered by @rivet-kit/core tokens"
              : activeFramework === "vue3"
                ? "Live Vue 3 SFC component powered by @rivet-kit/core tokens"
                : activeFramework === "astro"
                  ? "Astro Island preview with unified @rivet-kit/core contract (Experimental)"
                  : activeFramework === "svelte"
                    ? "Svelte 5 runes component preview with unified @rivet-kit/core contract (Experimental)"
                    : "SolidJS reactive component preview with unified @rivet-kit/core contract (Experimental)"}
          </span>
        </div>
        <div className="rk-framework-toggle">
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "react" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("react");
              setActiveCodeTab("react");
            }}
          >
            React
          </button>
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "vue3" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("vue3");
              setActiveCodeTab("vue");
            }}
          >
            Vue 3
          </button>
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "astro" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("astro");
              setActiveCodeTab("core");
            }}
          >
            Astro
          </button>
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "svelte" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("svelte");
              setActiveCodeTab("core");
            }}
          >
            Svelte
          </button>
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "solid" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("solid");
              setActiveCodeTab("core");
            }}
          >
            Solid
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Controls Panel */}
        <div className="glass-panel p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <HfIcon name="slidersHorizontal" size="1.25rem" />
            <span>Interactive Controls</span>
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-emerald-400 mb-1">
                Cluster Label
              </label>
              <InputText
                value={demoInput}
                onChange={(e) => setDemoInput(e.target.value)}
                placeholder="Enter cluster name"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-emerald-400 mb-1">
                Cloud Provider
              </label>
              <Select
                value={demoSelect}
                onChange={(val) => setDemoSelect(String(val))}
                options={[
                  { label: "Amazon Web Services (AWS)", value: "aws" },
                  { label: "Google Cloud Platform (GCP)", value: "gcp" },
                  { label: "Microsoft Azure", value: "azure" },
                ]}
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-medium">High Availability Replication</span>
              <ToggleSwitch checked={demoSwitch} onChange={setDemoSwitch} />
            </div>

            <div className="pt-2">
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-emerald-400">Node Capacity Target</span>
                <span>{demoSlider}%</span>
              </div>
              <Slider value={demoSlider} onChange={setDemoSlider} min={10} max={100} />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-medium">Reliability Score</span>
              <Rating value={demoRating} onChange={setDemoRating} />
            </div>
          </div>
        </div>

        {/* Real-time Preview Panel */}
        <div className="glass-panel p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <HfIcon name="sparkles" size="1.25rem" />
              <span>Live Composite Preview</span>
            </h3>

            <Card
              title={demoInput || "Cluster Node"}
              subtitle={`Target: ${demoSelect.toUpperCase()} | HA: ${demoSwitch ? "Enabled" : "Disabled"}`}
            >
              <div className="flex items-center gap-3 mb-3 pb-3 border-b border-[var(--border-subtle)]">
                <Avatar label="RK" shape="circle" size="normal" />
                <div>
                  <div className="font-semibold text-sm">Cluster Lead</div>
                  <div className="text-xs text-[var(--text-secondary)]">Universal Ops Engineer</div>
                </div>
              </div>
              <div className="space-y-3 py-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">Current Allocation</span>
                  <Badge value={`${demoSlider}%`} severity={demoSlider > 80 ? "success" : "warn"} />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">Health Rating</span>
                  <span className="text-amber-400">{"★".repeat(demoRating)}</span>
                </div>
              </div>
            </Card>

            {/* Dynamic Code Generator reflecting current state & active framework */}
            <pre className="rk-code-snippet">
              {activeFramework === "vue3"
                ? `<Card title="${demoInput}" subtitle="Target: ${demoSelect.toUpperCase()} | HA: ${demoSwitch ? "Enabled" : "Disabled"}">
  <Avatar label="RK" shape="circle" />
  <Badge :value="${demoSlider} + '%'" :severity="${demoSlider > 80 ? "'success'" : "'warn'"}" />
  <Rating :value="${demoRating}" />
</Card>`
                : activeFramework === "astro"
                  ? `---
import { Card, Avatar, Badge } from '@rivet-kit/astro';
---
<Card title="${demoInput}" subtitle="Target: ${demoSelect.toUpperCase()} | HA: ${demoSwitch ? "Enabled" : "Disabled"}">
  <Avatar label="RK" shape="circle" />
  <Badge value="${demoSlider}%" severity="${demoSlider > 80 ? "success" : "warn"}" />
</Card>`
                  : activeFramework === "svelte"
                    ? `<script>
  import { Card, Avatar, Badge, Rating } from '@rivet-kit/svelte';
</script>

<Card title="${demoInput}" subtitle="Target: ${demoSelect.toUpperCase()} | HA: ${demoSwitch ? "Enabled" : "Disabled"}">
  <Avatar label="RK" shape="circle" />
  <Badge value="${demoSlider}%" severity="${demoSlider > 80 ? "success" : "warn"}" />
  <Rating value={${demoRating}} />
</Card>`
                    : activeFramework === "solid"
                      ? `import { Card, Avatar, Badge, Rating } from '@rivet-kit/solid';

<Card title="${demoInput}" subtitle="Target: ${demoSelect.toUpperCase()} | HA: ${demoSwitch ? "Enabled" : "Disabled"}">
  <Avatar label="RK" shape="circle" />
  <Badge value="${demoSlider}%" severity="${demoSlider > 80 ? "success" : "warn"}" />
  <Rating value={${demoRating}} />
</Card>`
                      : `<Card title="${demoInput}" subtitle="Target: ${demoSelect.toUpperCase()} | HA: ${demoSwitch ? "Enabled" : "Disabled"}">
  <Avatar label="RK" shape="circle" />
  <Badge value="${demoSlider}%" severity="${demoSlider > 80 ? "success" : "warn"}" />
  <Rating value={${demoRating}} />
</Card>`}
            </pre>
          </div>

          <div className="pt-4 flex gap-3">
            <Button
              label="Trigger Live Toast"
              variant="primary"
              icon="check"
              onClick={showDemoToast}
            />
            <Button
              label="Reset State"
              variant="secondary"
              onClick={() => {
                setDemoInput("Production Cluster");
                setDemoSlider(85);
                setDemoRating(5);
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
