// @ts-nocheck
import React from "react";
import { Button, PremiumBadge, Chip, StatsCard, HfIcon } from "@rivet-kit/react";

export type SupportedFramework = "react" | "vue3" | "astro" | "svelte" | "solid";

export interface HeroSectionProps {
  activeFramework: SupportedFramework;
  copiedCommand: boolean;
  setActiveFramework: (fw: SupportedFramework) => void;
  setActiveCodeTab: (tab: string | number) => void;
  handleCopyCommand: () => void;
  showDemoToast: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeFramework,
  copiedCommand,
  setActiveFramework,
  setActiveCodeTab,
  handleCopyCommand,
  showDemoToast,
}) => {
  return (
    <section className="container pt-36 pb-20 text-center relative">
      <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-semibold">
        <PremiumBadge isPremium />
        <span>v0.2.0 Universal Type Specification Live</span>
        <Chip label="TS 7.0.2" className="ml-1" />
      </div>

      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
        The <span className="text-gradient">Universal Component Standard</span> for Modern
        TypeScript
      </h1>

      <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-8 leading-relaxed">
        One single source of truth across <strong>React</strong> and <strong>Vue 3</strong>, with
        experimental previews for <strong>Astro</strong>, <strong>Svelte</strong>, and{" "}
        <strong>Solid</strong>. Stop choosing between unstyled headless state engines and locked-in
        monolithic libraries.
      </p>

      {/* Framework Selector Pills */}
      <div className="rk-hero-frameworks">
        <span className="rk-hero-frameworks-label">Active Framework Package</span>
        <div className="rk-framework-toggle rk-framework-toggle--lg">
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "react" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("react");
              setActiveCodeTab("react");
            }}
          >
            ⚛️ @rivet-kit/react
          </button>
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "vue3" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("vue3");
              setActiveCodeTab("vue");
            }}
          >
            🟢 @rivet-kit/vue3
          </button>
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "astro" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("astro");
              setActiveCodeTab("core");
            }}
          >
            🚀 @rivet-kit/astro
          </button>
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "svelte" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("svelte");
              setActiveCodeTab("core");
            }}
          >
            🧡 @rivet-kit/svelte
          </button>
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "solid" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("solid");
              setActiveCodeTab("core");
            }}
          >
            🔷 @rivet-kit/solid
          </button>
        </div>
      </div>

      {/* CLI Install Box */}
      <div className="rk-cli-box">
        <span className="rk-cli-prompt">$</span>
        <code className="rk-cli-code">
          npm install @rivet-kit/{activeFramework} @rivet-kit/core
        </code>
        <button
          type="button"
          className="rk-cli-copy"
          onClick={handleCopyCommand}
          title="Copy Install Command"
        >
          <HfIcon name={copiedCommand ? "check" : "download"} size={16} />
          <span>{copiedCommand ? "Copied" : "Copy"}</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
        <Button
          label={`Get Started with ${activeFramework.toUpperCase()}`}
          variant="primary"
          size="lg"
          icon="check"
          onClick={showDemoToast}
        />
        <Button
          label="Explore Playground"
          variant="secondary"
          size="lg"
          icon="arrowLeft"
          onClick={() => {
            document.getElementById("playground")?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      </div>

      {/* Real Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left max-w-4xl mx-auto">
        <StatsCard label="Universal Primitives" value="45+" icon="box" color="green" highlight />
        <StatsCard
          label="Framework Adapters"
          value="2 Active · 3 Preview"
          icon="code"
          color="amber"
          highlight
        />
        <StatsCard
          label="Unit Test Suite"
          value="277+ Tests"
          icon="shield"
          color="green"
          highlight
        />
        <StatsCard
          label="Compiler Engine"
          value="TypeScript 7"
          icon="sparkles"
          color="default"
          highlight
        />
      </div>
    </section>
  );
};
