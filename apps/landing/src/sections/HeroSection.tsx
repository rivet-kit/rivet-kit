import React from "react";
import { Button, PremiumBadge, Chip, StatsCard, HfIcon } from "@rivet-kit/react";

/** Target framework or runtime ecosystem supported by Rivet Kit. */
export type SupportedFramework = "react" | "vue3" | "astro" | "svelte" | "solid" | "rust" | "go";

/** Props for {@link HeroSection}. */
export interface HeroSectionProps {
  activeFramework: SupportedFramework;
  copiedCommand: boolean;
  setActiveFramework: (fw: SupportedFramework) => void;
  setActiveCodeTab: (tab: string | number) => void;
  handleCopyCommand: () => void;
  showDemoToast: () => void;
}

/**
 * Above-the-fold hero section featuring ecosystem selector pills, CLI install box, and key metrics.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({
  activeFramework,
  copiedCommand,
  setActiveFramework,
  setActiveCodeTab,
  handleCopyCommand,
  showDemoToast,
}) => {
  const getCliCommand = (fw: SupportedFramework) => {
    switch (fw) {
      case "rust":
        return "cargo add rivet-kit";
      case "go":
        return "go get github.com/rivet-kit/rivet-kit/pkg/rivetkit";
      default:
        return `npm install @rivet-kit/${fw} @rivet-kit/core`;
    }
  };

  return (
    <section className="container pt-36 pb-20 text-center relative">
      <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs md:text-sm font-semibold">
        <PremiumBadge isPremium />
        <span>v1.0.0 Production Release Ready</span>
        <span className="hidden sm:inline text-emerald-600">·</span>
        <span className="text-emerald-300">Dual BEM Contract (.hf-* / .rk-*)</span>
        <Chip label="92.13% Mutation Score" className="ml-1" />
      </div>

      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
        The <span className="text-gradient">Universal Frontend Kit</span> for Modern Applications
      </h1>

      <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto mb-8 leading-relaxed">
        One unified design token foundation, zero Tailwind runtime requirement, and 100% contract
        parity across <strong className="text-emerald-400">React</strong>,{" "}
        <strong className="text-emerald-400">Vue 3</strong>,{" "}
        <strong className="text-emerald-400">Svelte 5</strong>,{" "}
        <strong className="text-emerald-400">Astro</strong>, and{" "}
        <strong className="text-emerald-400">SolidJS</strong>, with official native packages for{" "}
        <strong className="text-emerald-400">Rust</strong> and{" "}
        <strong className="text-emerald-400">Go</strong>.
      </p>

      {/* Framework Selector Pills */}
      <div className="rk-hero-frameworks">
        <span className="rk-hero-frameworks-label">Choose Target Ecosystem</span>
        <div className="rk-framework-toggle rk-framework-toggle--lg flex-wrap justify-center">
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "react" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("react");
              setActiveCodeTab("react");
            }}
          >
            ⚛️ React
          </button>
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "vue3" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("vue3");
              setActiveCodeTab("vue");
            }}
          >
            🟢 Vue 3
          </button>
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "svelte" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("svelte");
              setActiveCodeTab("svelte");
            }}
          >
            🧡 Svelte 5
          </button>
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "astro" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("astro");
              setActiveCodeTab("astro");
            }}
          >
            🚀 Astro
          </button>
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "solid" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("solid");
              setActiveCodeTab("solid");
            }}
          >
            🔷 SolidJS
          </button>
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "rust" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("rust");
              setActiveCodeTab("rust");
            }}
          >
            🦀 Rust (crates)
          </button>
          <button
            type="button"
            className={`rk-framework-btn ${activeFramework === "go" ? "rk-framework-btn--active" : ""}`}
            onClick={() => {
              setActiveFramework("go");
              setActiveCodeTab("go");
            }}
          >
            🦫 Go (pkg)
          </button>
        </div>
      </div>

      {/* CLI Install Box */}
      <div className="rk-cli-box">
        <span className="rk-cli-prompt">$</span>
        <code className="rk-cli-code">{getCliCommand(activeFramework)}</code>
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
          label="Explore 48 Primitives"
          variant="secondary"
          size="lg"
          icon="box"
          onClick={() => {
            document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
          }}
        />
        <Button
          label="Interactive Playground"
          variant="outlined"
          size="lg"
          icon="sparkles"
          onClick={() => {
            document.getElementById("playground")?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      </div>

      {/* Real Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left max-w-4xl mx-auto">
        <StatsCard
          label="Universal Primitives"
          value="48 Components"
          icon="box"
          color="green"
          highlight
        />
        <StatsCard
          label="Ecosystem Packages"
          value="7 Ready Targets"
          icon="code"
          color="green"
          highlight
        />
        <StatsCard
          label="Mutation Testing"
          value="92.13% Score"
          icon="shield"
          color="green"
          highlight
        />
        <StatsCard
          label="Zero Tailwind Engine"
          value="81 KB CSS (11 KB gzip)"
          icon="sparkles"
          color="default"
          highlight
        />
      </div>
    </section>
  );
};
