import React from "react";
import { Avatar, Badge, Button, Card, HfIcon, Tag } from "@rivet-kit/react";
import type { SupportedFramework } from "../HeroSection";

/**
 * Props for {@link PlaygroundPreviewPanel}.
 */
export interface PlaygroundPreviewPanelProps {
  /** Currently selected target framework. */
  activeFramework: SupportedFramework;
  /** Current cluster name value. */
  demoInput: string;
  /** Current cloud provider value. */
  demoSelect: string;
  /** Current HA replication switch value. */
  demoSwitch: boolean;
  /** Current capacity percentage value. */
  demoSlider: number;
  /** Current SLA star rating value. */
  demoRating: number;
  /** Triggers the universal demo toast notification. */
  showDemoToast: () => void;
  /** Resets playground controls back to their default state. */
  onResetDefaults: () => void;
}

/**
 * Generates framework-specific snippet markup reflecting the current playground state.
 */
export function buildFrameworkCodeSnippet(
  activeFramework: SupportedFramework,
  demoInput: string,
  demoSelect: string,
  demoSwitch: boolean,
  demoSlider: number,
  demoRating: number,
): string {
  const cloud = demoSelect.toUpperCase();
  const status = demoSwitch ? "Active" : "Standby";
  const severity = demoSwitch ? "success" : "warn";

  if (activeFramework === "vue3") {
    return `<Card title="${demoInput}" subtitle="Cloud: ${cloud}">
  <Avatar label="RK" shape="circle" />
  <Tag value="${status}" severity="${severity}" rounded />
  <Badge :value="${demoSlider} + '%'" />
  <Rating :value="${demoRating}" />
</Card>`;
  }

  if (activeFramework === "astro") {
    return `---
import { Card, Avatar, Tag, Badge } from '@rivet-kit/astro';
---
<Card title="${demoInput}" subtitle="Cloud: ${cloud}">
  <Avatar label="RK" shape="circle" />
  <Tag value="${status}" severity="${severity}" rounded />
  <Badge value="${demoSlider}%" />
</Card>`;
  }

  if (activeFramework === "svelte") {
    return `<script>
  import { Card, Avatar, Tag, Badge, Rating } from '@rivet-kit/svelte';
</script>

<Card title="${demoInput}" subtitle="Cloud: ${cloud}">
  <Avatar label="RK" shape="circle" />
  <Tag value="${status}" rounded />
  <Badge value="${demoSlider}%" />
  <Rating value={${demoRating}} />
</Card>`;
  }

  if (activeFramework === "solid") {
    return `import { Card, Avatar, Tag, Badge, Rating } from '@rivet-kit/solid';

<Card title="${demoInput}" subtitle="Cloud: ${cloud}">
  <Avatar label="RK" shape="circle" />
  <Tag value="${status}" rounded />
  <Badge value="${demoSlider}%" />
  <Rating value={${demoRating}} />
</Card>`;
  }

  return `<Card title="${demoInput}" subtitle="Cloud: ${cloud}">
  <Avatar label="RK" shape="circle" />
  <Tag value="${status}" severity="${severity}" rounded />
  <Badge value="${demoSlider}%" />
  <Rating value={${demoRating}} />
</Card>`;
}

/**
 * Live composite component preview and generated framework code snippet panel.
 */
export const PlaygroundPreviewPanel: React.FC<PlaygroundPreviewPanelProps> = ({
  activeFramework,
  demoInput,
  demoSelect,
  demoSwitch,
  demoSlider,
  demoRating,
  showDemoToast,
  onResetDefaults,
}) => (
  <div className="glass-panel p-6 flex flex-col justify-between">
    <div>
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-[var(--text-primary)]">
        <HfIcon name="sparkles" size="1.25rem" />
        <span>Live Composite Component Output</span>
      </h3>

      <Card
        title={demoInput || "Universal Cluster"}
        subtitle={`Cloud: ${demoSelect.toUpperCase()} | SLA: ${demoRating} Stars`}
      >
        <div className="flex items-center gap-3 mb-3 pb-3 border-b border-[var(--border-subtle)]">
          <Avatar label="RK" shape="circle" size="normal" />
          <div>
            <div className="font-semibold text-sm text-[var(--text-primary)]">
              Enterprise Orchestrator
            </div>
            <div className="text-xs text-[var(--text-secondary)]">
              Single source of truth via @rivet-kit/core
            </div>
          </div>
        </div>

        <div className="space-y-3 py-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[var(--text-secondary)]">HA Node Status</span>
            <Tag
              value={demoSwitch ? "Active Cluster" : "Standby"}
              severity={demoSwitch ? "success" : "warn"}
              rounded
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-[var(--text-secondary)]">Capacity Target</span>
            <Badge value={`${demoSlider}%`} severity={demoSlider > 80 ? "success" : "info"} />
          </div>
        </div>
      </Card>

      <div className="mt-4">
        <span className="text-[11px] font-bold text-[var(--text-muted)] tracking-wider uppercase block mb-1">
          Generated Code ({activeFramework.toUpperCase()}):
        </span>
        <pre className="rk-code-snippet">
          {buildFrameworkCodeSnippet(
            activeFramework,
            demoInput,
            demoSelect,
            demoSwitch,
            demoSlider,
            demoRating,
          )}
        </pre>
      </div>
    </div>

    <div className="pt-4 flex gap-3">
      <Button
        label="Trigger Universal Toast"
        variant="primary"
        icon="check"
        onClick={showDemoToast}
      />
      <Button label="Reset Defaults" variant="secondary" onClick={onResetDefaults} />
    </div>
  </div>
);
