import React, { useState } from "react";
import { HfIcon, useToast } from "@rivet-kit/react";
import type { SupportedFramework } from "./HeroSection";
import { PlaygroundFormsPanel } from "./playground/PlaygroundFormsPanel";
import { PlaygroundMetricsPanel } from "./playground/PlaygroundMetricsPanel";
import {
  PlaygroundOverlaysPanel,
  PlaygroundOverlayModals,
} from "./playground/PlaygroundOverlaysPanel";
import { PlaygroundPreviewPanel } from "./playground/PlaygroundPreviewPanel";

/**
 * Props for {@link PlaygroundSection}.
 */
export interface PlaygroundSectionProps {
  /** Currently selected target framework across the landing page. */
  activeFramework: SupportedFramework;
  /** Updates the active target framework. */
  setActiveFramework: (fw: SupportedFramework) => void;
  /** Updates the active architecture code preview tab. */
  setActiveCodeTab: (tab: string | number) => void;
  /** Current cluster name input value. */
  demoInput: string;
  /** Updates the cluster name input value. */
  setDemoInput: (val: string) => void;
  /** Current cloud provider selection. */
  demoSelect: string;
  /** Updates the cloud provider selection. */
  setDemoSelect: (val: string) => void;
  /** Current HA replication switch value. */
  demoSwitch: boolean;
  /** Updates the HA replication switch value. */
  setDemoSwitch: (val: boolean) => void;
  /** Current capacity target percentage. */
  demoSlider: number;
  /** Updates the capacity target percentage. */
  setDemoSlider: (val: number) => void;
  /** Current reliability SLA star rating. */
  demoRating: number;
  /** Updates the reliability SLA star rating. */
  setDemoRating: (val: number) => void;
  /** Triggers the demo verification toast. */
  showDemoToast: () => void;
}

const DOMAIN_TABS = [
  { id: "forms" as const, label: "Forms & Inputs", heading: "Form Controls & Two-Way State" },
  { id: "metrics" as const, label: "Metrics & Telemetry", heading: "Real-Time Telemetry & Gauges" },
  {
    id: "overlays" as const,
    label: "Overlays & Alerts",
    heading: "Modal Overlays & Notification Actions",
  },
];

/**
 * Multi-domain interactive playground showcasing forms, telemetry gauges, overlays, and live code generation.
 */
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

  const handleResetDefaults = () => {
    setDemoInput("Production Cluster");
    setDemoSlider(85);
    setDemoRating(5);
    setDemoSwitch(true);
    setShowEncryptedChip(true);
  };

  const activeHeading = DOMAIN_TABS.find((t) => t.id === activeTab)?.heading ?? "";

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
        <div className="flex items-center gap-2">
          {DOMAIN_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                activeTab === tab.id
                  ? "bg-emerald-600 text-white border-emerald-500 shadow"
                  : "bg-transparent text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-emerald-500/40"
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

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
        <div className="glass-panel p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-[var(--text-primary)]">
            <HfIcon name="slidersHorizontal" size="1.25rem" />
            <span>{activeHeading}</span>
          </h3>

          {activeTab === "forms" && (
            <PlaygroundFormsPanel
              demoInput={demoInput}
              setDemoInput={setDemoInput}
              passwordValue={passwordValue}
              setPasswordValue={setPasswordValue}
              demoSelect={demoSelect}
              setDemoSelect={setDemoSelect}
              demoSwitch={demoSwitch}
              setDemoSwitch={setDemoSwitch}
              demoSlider={demoSlider}
              setDemoSlider={setDemoSlider}
              demoRating={demoRating}
              setDemoRating={setDemoRating}
            />
          )}

          {activeTab === "metrics" && (
            <PlaygroundMetricsPanel
              demoSlider={demoSlider}
              demoRating={demoRating}
              showEncryptedChip={showEncryptedChip}
              onRemoveEncryptedChip={() => setShowEncryptedChip(false)}
              onRestoreEncryptedChip={() => setShowEncryptedChip(true)}
            />
          )}

          {activeTab === "overlays" && (
            <PlaygroundOverlaysPanel
              onOpenDialog={() => setDialogVisible(true)}
              onOpenDrawer={() => setDrawerVisible(true)}
              onTriggerToast={triggerToast}
            />
          )}
        </div>

        <PlaygroundPreviewPanel
          activeFramework={activeFramework}
          demoInput={demoInput}
          demoSelect={demoSelect}
          demoSwitch={demoSwitch}
          demoSlider={demoSlider}
          demoRating={demoRating}
          showDemoToast={showDemoToast}
          onResetDefaults={handleResetDefaults}
        />
      </div>

      <PlaygroundOverlayModals
        dialogVisible={dialogVisible}
        onHideDialog={() => setDialogVisible(false)}
        onConfirmDialog={() => {
          setDialogVisible(false);
          toast.add({
            severity: "success",
            summary: "Cluster Action Confirmed",
            detail: "Node changes saved to cluster registry.",
          });
        }}
        drawerVisible={drawerVisible}
        onHideDrawer={() => setDrawerVisible(false)}
        demoInput={demoInput}
        demoSlider={demoSlider}
        demoSelect={demoSelect}
      />
    </section>
  );
};
