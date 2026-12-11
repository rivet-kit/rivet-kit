import React, { useState } from "react";
import {
  Button,
  Badge,
  Tag,
  Chip,
  Avatar,
  Card,
  InputText,
  Password,
  Select,
  ToggleSwitch,
  Slider,
  Rating,
  HfIcon,
  Knob,
  ProgressBar,
  Dialog,
  Drawer,
  StatsCard,
  useToast,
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
  const [activeTab, setActiveTab] = useState<"forms" | "metrics" | "overlays">("forms");
  const [passwordValue, setPasswordValue] = useState("s3cur3-p@ssw0rd");
  const [dialogVisible, setDialogVisible] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [showEncryptedChip, setShowEncryptedChip] = useState(true);

  const toast = useToast();

  const triggerToast = (severity: "success" | "info" | "warn" | "error") => {
    toast.add({
      severity,
      summary: `${severity.toUpperCase()} Notification`,
      detail: `Verified universal notification behavior across @rivet-kit/${activeFramework}!`,
      life: 3000,
    });
  };

  return (
    <section id="playground" className="container py-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-3">Multi-Domain Interactive Playground</h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
          Test real Rivet Kit primitives across multiple enterprise domains. Switch frameworks to
          verify identical behavior, props, and design system contracts.
        </p>
      </div>

      {/* Framework & Domain Selector */}
      <div className="glass-panel max-w-5xl mx-auto mb-8 p-4 flex flex-wrap items-center justify-between gap-4">
        {/* Domain Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
              activeTab === "forms"
                ? "bg-emerald-600 text-white border-emerald-500 shadow"
                : "bg-transparent text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-emerald-500/40"
            }`}
            onClick={() => setActiveTab("forms")}
          >
            Forms & Inputs
          </button>
          <button
            type="button"
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
              activeTab === "metrics"
                ? "bg-emerald-600 text-white border-emerald-500 shadow"
                : "bg-transparent text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-emerald-500/40"
            }`}
            onClick={() => setActiveTab("metrics")}
          >
            Metrics & Telemetry
          </button>
          <button
            type="button"
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
              activeTab === "overlays"
                ? "bg-emerald-600 text-white border-emerald-500 shadow"
                : "bg-transparent text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-emerald-500/40"
            }`}
            onClick={() => setActiveTab("overlays")}
          >
            Overlays & Alerts
          </button>
        </div>

        {/* Framework Switcher */}
        <div className="rk-framework-toggle">
          {(["react", "vue3", "astro", "svelte", "solid"] as const).map((fw) => (
            <button
              key={fw}
              type="button"
              className={`rk-framework-btn ${activeFramework === fw ? "rk-framework-btn--active" : ""}`}
              onClick={() => {
                setActiveFramework(fw);
                setActiveCodeTab(fw === "vue3" ? "vue" : fw === "react" ? "react" : "core");
              }}
            >
              {fw === "vue3" ? "Vue 3" : fw.charAt(0).toUpperCase() + fw.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Domain Controls Panel */}
        <div className="glass-panel p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-[var(--text-primary)]">
            <HfIcon name="slidersHorizontal" size="1.25rem" />
            <span>
              {activeTab === "forms" && "Form Controls & Two-Way State"}
              {activeTab === "metrics" && "Real-Time Telemetry & Gauges"}
              {activeTab === "overlays" && "Modal Overlays & Notification Actions"}
            </span>
          </h3>

          {activeTab === "forms" && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-emerald-400 mb-1">
                  Cluster Name
                </label>
                <InputText
                  value={demoInput}
                  onChange={(e) => setDemoInput(e.target.value)}
                  placeholder="Enter cluster name"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-400 mb-1">
                  Security Passphrase (Mask Toggle)
                </label>
                <Password
                  value={passwordValue}
                  onChange={(e) => setPasswordValue(e.target.value)}
                  placeholder="Enter secure key"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-400 mb-1">
                  Cloud Infrastructure Provider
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

              <div className="flex items-center justify-between pt-1">
                <span className="text-sm font-medium text-[var(--text-primary)]">
                  High Availability Replication
                </span>
                <ToggleSwitch checked={demoSwitch} onChange={setDemoSwitch} />
              </div>

              <div className="pt-2">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-emerald-400">Node Capacity Target</span>
                  <span className="font-bold text-[var(--text-primary)]">{demoSlider}%</span>
                </div>
                <Slider value={demoSlider} onChange={setDemoSlider} min={10} max={100} />
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-sm font-medium text-[var(--text-primary)]">
                  Reliability SLA Score
                </span>
                <Rating value={demoRating} onChange={setDemoRating} />
              </div>
            </div>
          )}

          {activeTab === "metrics" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <StatsCard
                  label="Nodes Online"
                  value="128 / 128"
                  icon="shield"
                  color="green"
                  highlight
                />
                <StatsCard
                  label="Load Average"
                  value={`${demoSlider}%`}
                  icon="slidersHorizontal"
                  color="amber"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5 font-semibold text-[var(--text-secondary)]">
                  <span>Storage Allocation</span>
                  <span>{demoSlider}%</span>
                </div>
                <ProgressBar value={demoSlider} showValue />
              </div>

              <div className="flex items-center justify-around p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <div className="text-center">
                  <Knob value={demoSlider} size={84} />
                  <div className="text-xs text-[var(--text-muted)] mt-1 font-semibold">
                    Cluster CPU
                  </div>
                </div>
                <div className="text-center">
                  <Knob value={demoRating * 20} size={84} />
                  <div className="text-xs text-[var(--text-muted)] mt-1 font-semibold">
                    Uptime Metric
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <Chip label="High Throughput" />
                <Chip label="Multi-Region" />
                {showEncryptedChip && (
                  <Chip label="Encrypted" removable onRemove={() => setShowEncryptedChip(false)} />
                )}
              </div>
            </div>
          )}

          {activeTab === "overlays" && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-semibold text-emerald-400 block mb-2">
                  Modal Overlays
                </span>
                <div className="flex flex-wrap gap-3">
                  <Button
                    label="Open Inspection Dialog"
                    variant="primary"
                    icon="eye"
                    onClick={() => setDialogVisible(true)}
                  />
                  <Button
                    label="Open Sidebar Drawer"
                    variant="secondary"
                    icon="columns"
                    onClick={() => setDrawerVisible(true)}
                  />
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold text-emerald-400 block mb-2">
                  Interactive Toast Triggers
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    label="Success Toast"
                    variant="primary"
                    size="sm"
                    onClick={() => triggerToast("success")}
                  />
                  <Button
                    label="Info Toast"
                    variant="secondary"
                    size="sm"
                    onClick={() => triggerToast("info")}
                  />
                  <Button
                    label="Warning Toast"
                    variant="secondary"
                    size="sm"
                    onClick={() => triggerToast("warn")}
                  />
                  <Button
                    label="Danger Toast"
                    variant="contrast"
                    size="sm"
                    onClick={() => triggerToast("error")}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Live Composite Preview & Code Generation */}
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

            {/* Dynamic Code Preview */}
            <div className="mt-4">
              <span className="text-[11px] font-bold text-[var(--text-muted)] tracking-wider uppercase block mb-1">
                Generated Code ({activeFramework.toUpperCase()}):
              </span>
              <pre className="rk-code-snippet">
                {activeFramework === "vue3"
                  ? `<Card title="${demoInput}" subtitle="Cloud: ${demoSelect.toUpperCase()}">
  <Avatar label="RK" shape="circle" />
  <Tag value="${demoSwitch ? "Active" : "Standby"}" severity="${demoSwitch ? "success" : "warn"}" rounded />
  <Badge :value="${demoSlider} + '%'" />
  <Rating :value="${demoRating}" />
</Card>`
                  : activeFramework === "astro"
                    ? `---
import { Card, Avatar, Tag, Badge } from '@rivet-kit/astro';
---
<Card title="${demoInput}" subtitle="Cloud: ${demoSelect.toUpperCase()}">
  <Avatar label="RK" shape="circle" />
  <Tag value="${demoSwitch ? "Active" : "Standby"}" severity="${demoSwitch ? "success" : "warn"}" rounded />
  <Badge value="${demoSlider}%" />
</Card>`
                    : activeFramework === "svelte"
                      ? `<script>
  import { Card, Avatar, Tag, Badge, Rating } from '@rivet-kit/svelte';
</script>

<Card title="${demoInput}" subtitle="Cloud: ${demoSelect.toUpperCase()}">
  <Avatar label="RK" shape="circle" />
  <Tag value="${demoSwitch ? "Active" : "Standby"}" rounded />
  <Badge value="${demoSlider}%" />
  <Rating value={${demoRating}} />
</Card>`
                      : activeFramework === "solid"
                        ? `import { Card, Avatar, Tag, Badge, Rating } from '@rivet-kit/solid';

<Card title="${demoInput}" subtitle="Cloud: ${demoSelect.toUpperCase()}">
  <Avatar label="RK" shape="circle" />
  <Tag value="${demoSwitch ? "Active" : "Standby"}" rounded />
  <Badge value="${demoSlider}%" />
  <Rating value={${demoRating}} />
</Card>`
                        : `<Card title="${demoInput}" subtitle="Cloud: ${demoSelect.toUpperCase()}">
  <Avatar label="RK" shape="circle" />
  <Tag value="${demoSwitch ? "Active" : "Standby"}" severity="${demoSwitch ? "success" : "warn"}" rounded />
  <Badge value="${demoSlider}%" />
  <Rating value={${demoRating}} />
</Card>`}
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
            <Button
              label="Reset Defaults"
              variant="secondary"
              onClick={() => {
                setDemoInput("Production Cluster");
                setDemoSlider(85);
                setDemoRating(5);
                setDemoSwitch(true);
              }}
            />
          </div>
        </div>
      </div>

      {/* Accessible Live Modal Dialog */}
      <Dialog
        visible={dialogVisible}
        onHide={() => setDialogVisible(false)}
        header="Cluster Node Inspection"
        footer={
          <div className="flex justify-end gap-2">
            <Button label="Close" variant="secondary" onClick={() => setDialogVisible(false)} />
            <Button
              label="Confirm Action"
              variant="primary"
              onClick={() => {
                setDialogVisible(false);
                toast.add({
                  severity: "success",
                  summary: "Cluster Action Confirmed",
                  detail: "Node changes saved to cluster registry.",
                });
              }}
            />
          </div>
        }
      >
        <p className="text-sm text-[var(--text-main)] mb-3 leading-relaxed">
          This accessible dialog utilizes full WAI-ARIA modal semantics, background scroll locking,
          and keyboard focus management.
        </p>
        <div className="p-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs">
          <strong>Node:</strong> {demoInput} | <strong>Capacity:</strong> {demoSlider}% |{" "}
          <strong>Provider:</strong> {demoSelect.toUpperCase()}
        </div>
      </Dialog>

      {/* Accessible Live Drawer */}
      <Drawer
        visible={drawerVisible}
        position="right"
        onHide={() => setDrawerVisible(false)}
        header="System Inspection Drawer"
      >
        <div className="p-4 space-y-4">
          <p className="text-sm text-[var(--text-main)]">
            Slide-out drawer navigation panel with smooth glassmorphism background blur and edge
            transitions.
          </p>
          <div className="space-y-2">
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Health Status
            </div>
            <ProgressBar value={demoSlider} showValue />
          </div>
          <Button
            label="Close Drawer"
            variant="secondary"
            className="w-full mt-4"
            onClick={() => setDrawerVisible(false)}
          />
        </div>
      </Drawer>
    </section>
  );
};
