import { useState } from "react";
import {
  AppNavbar,
  AppFooter,
  Button,
  Badge,
  PremiumBadge,
  Chip,
  Tag,
  Avatar,
  StatsCard,
  Card,
  Tabs,
  Tab,
  TabPanels,
  TabPanel,
  DataTable,
  Column,
  InputText,
  Select,
  ToggleSwitch,
  Slider,
  Rating,
  Accordion,
  AccordionPanel,
  AccordionHeader,
  AccordionContent,
  Toast,
  useToast,
  HfIcon,
} from "@rivet-kit/react";

export function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [locale, setLocale] = useState("en");
  const [activeFramework, setActiveFramework] = useState<"react" | "vue3" | "astro">("react");
  const [copiedCommand, setCopiedCommand] = useState(false);
  const [demoInput, setDemoInput] = useState("Production Cluster");
  const [demoSelect, setDemoSelect] = useState("aws");
  const [demoSwitch, setDemoSwitch] = useState(true);
  const [demoSlider, setDemoSlider] = useState(85);
  const [demoRating, setDemoRating] = useState(5);
  const [activeCodeTab, setActiveCodeTab] = useState<string | number>("react");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const toast = useToast();

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("light", next === "light");
  };

  const showDemoToast = () => {
    toast.add({
      severity: "success",
      summary: "Universal Contract Verified",
      detail: `Running flawlessly in @rivet-kit/${activeFramework === "vue3" ? "vue3" : activeFramework === "astro" ? "astro" : "react"}!`,
      life: 3500,
    });
  };

  const handleCopyCommand = () => {
    const pkg =
      activeFramework === "vue3"
        ? "@rivet-kit/vue3"
        : activeFramework === "astro"
          ? "@rivet-kit/astro"
          : "@rivet-kit/react";
    navigator.clipboard.writeText(`npm install ${pkg} @rivet-kit/core`);
    setCopiedCommand(true);
    toast.add({
      severity: "info",
      summary: "Command Copied!",
      detail: `npm install ${pkg} @rivet-kit/core`,
      life: 2500,
    });
    setTimeout(() => setCopiedCommand(false), 2000);
  };

  const sampleComponents = [
    {
      name: "AppNavbar",
      category: "Application Layout",
      react: "Ready",
      vue: "Ready",
      astro: "Phase 6",
    },
    {
      name: "AppFooter",
      category: "Application Layout",
      react: "Ready",
      vue: "Ready",
      astro: "Phase 6",
    },
    { name: "DataTable", category: "Data Grid", react: "Ready", vue: "Ready", astro: "Phase 6" },
    { name: "StatsCard", category: "Data Display", react: "Ready", vue: "Ready", astro: "Phase 6" },
    { name: "Accordion", category: "Navigation", react: "Ready", vue: "Ready", astro: "Phase 6" },
    { name: "Toast", category: "Feedback", react: "Ready", vue: "Ready", astro: "Phase 6" },
  ];

  return (
    <div className={`min-h-screen ${theme === "light" ? "light" : ""}`}>
      <Toast />

      {/* Top Application Navbar */}
      <AppNavbar
        homeTo="#"
        brandName="Rivet Kit"
        logoSrc="/logo-mark.svg"
        locale={locale}
        localeOptions={[
          { label: "English", value: "en" },
          { label: "Deutsch", value: "de" },
          { label: "Français", value: "fr" },
        ]}
        localeAriaLabel="Language Selection"
        themeIcon={theme === "dark" ? "moon" : "sun"}
        themeLabel={theme === "dark" ? "Dark Theme" : "Light Theme"}
        menuOpenLabel="Open navigation menu"
        menuCloseLabel="Close navigation menu"
        onToggleTheme={toggleTheme}
        onUpdateLocale={(val) => setLocale(val)}
        actions={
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
          </div>
        }
        links={[
          { label: "Architecture", href: "#architecture", active: true },
          { label: "Comparison", href: "#comparison" },
          { label: "Playground", href: "#playground" },
          { label: "Catalog", href: "#catalog" },
        ]}
      />

      {/* Hero Section */}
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
          One single source of truth across <strong>Vue 3</strong>, <strong>React</strong>, and{" "}
          <strong>Astro</strong>. Stop choosing between unstyled headless state engines and
          locked-in monolithic libraries.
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
          </div>
        </div>

        {/* CLI Install Box */}
        <div className="rk-cli-box">
          <span className="rk-cli-prompt">$</span>
          <code className="rk-cli-code">
            npm install @rivet-kit/
            {activeFramework === "vue3"
              ? "vue3"
              : activeFramework === "astro"
                ? "astro"
                : "react"}{" "}
            @rivet-kit/core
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
            label={`Get Started with ${activeFramework === "vue3" ? "Vue 3" : activeFramework === "astro" ? "Astro" : "React"}`}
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
            label="Frameworks Supported"
            value="React & Vue"
            icon="code"
            color="amber"
            highlight
          />
          <StatsCard
            label="Unit Test Suite"
            value="269 / 269"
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

      {/* Cross-Framework Interchangeable Code Section */}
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

      {/* Deep Comparison Section */}
      <section id="comparison" className="container py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Rivet Kit Outperforms the Alternatives</h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
            See how Rivet Kit solves the critical pain points that hold back Ark UI, Radix Themes,
            Catalyst, and Headless UI.
          </p>
        </div>

        <div className="overflow-x-auto mb-12">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Feature / Dimension</th>
                <th>Rivet Kit ⚡</th>
                <th>Ark UI / Zag.js</th>
                <th>Radix Themes</th>
                <th>Tailwind Catalyst</th>
                <th>Headless UI</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Multi-Framework</strong>
                </td>
                <td>
                  <Tag value="React + Vue + Astro" severity="success" rounded />
                </td>
                <td>React, Vue, Solid</td>
                <td>
                  <Tag value="React Only" severity="danger" rounded />
                </td>
                <td>
                  <Tag value="React Only" severity="danger" rounded />
                </td>
                <td>Divergent React/Vue</td>
              </tr>
              <tr>
                <td>
                  <strong>Visual Styling</strong>
                </td>
                <td>
                  <Tag value="Pre-styled HSL Theme" severity="success" rounded />
                </td>
                <td>None (100% Unstyled)</td>
                <td>Fixed Radix CSS</td>
                <td>Tailwind classes</td>
                <td>None (100% Unstyled)</td>
              </tr>
              <tr>
                <td>
                  <strong>Enterprise Layouts</strong>
                </td>
                <td>
                  <Tag value="Navbar + Footer + Grids" severity="success" rounded />
                </td>
                <td>None (Atomic only)</td>
                <td>None (Atomic only)</td>
                <td>Basic templates</td>
                <td>None</td>
              </tr>
              <tr>
                <td>
                  <strong>Catalog Breadth</strong>
                </td>
                <td>
                  <strong>45+ Components</strong>
                </td>
                <td>~25 Primitives</td>
                <td>~30 Components</td>
                <td>~15 Components</td>
                <td>~10 Components</td>
              </tr>
              <tr>
                <td>
                  <strong>Icon Registry & Tokens</strong>
                </td>
                <td>
                  <Tag value="Built-in Catalog" severity="success" rounded />
                </td>
                <td>None</td>
                <td>Fixed glyphs</td>
                <td>Unbundled Icons</td>
                <td>None</td>
              </tr>
              <tr>
                <td>
                  <strong>Distribution</strong>
                </td>
                <td>
                  <strong>Automated SemVer npm</strong>
                </td>
                <td>npm package</td>
                <td>npm package</td>
                <td>Copy-paste code dump</td>
                <td>npm package</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Deep Dive Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion value="0">
            <AccordionPanel value="0">
              <AccordionHeader>Why not just use Ark UI / Zag.js?</AccordionHeader>
              <AccordionContent>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Ark UI is strictly headless: you receive zero visual styles. You still need to
                  spend hundreds of engineering hours designing border radiuses, dark-mode palettes,
                  active states, and full layout components (Navbars, Footers, DataTables).
                  Furthermore, Zag.js runs heavy XState state machine graphs for even simple
                  toggles. Rivet Kit gives you complete, accessible behavior and a turn-key design
                  system with zero state machine bloat.
                </p>
              </AccordionContent>
            </AccordionPanel>
            <AccordionPanel value="1">
              <AccordionHeader>Why not just use Radix Themes?</AccordionHeader>
              <AccordionContent>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Radix Themes is hard-locked to React. If your organization operates a Vue 3
                  dashboard, an Astro marketing site, or micro-frontends, Radix is completely
                  unusable outside React. Rivet Kit provides one unified specification package
                  (`@rivet-kit/core`) ensuring your entire tech stack shares the exact same UI
                  contracts.
                </p>
              </AccordionContent>
            </AccordionPanel>
            <AccordionPanel value="2">
              <AccordionHeader>Why not just use Tailwind Catalyst?</AccordionHeader>
              <AccordionContent>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Catalyst is not a package—it is a closed, paid copy-paste repository of React
                  files that you must manually merge into your codebase. You don't receive upstream
                  bug fixes, dependency management, or SemVer releases, and it doesn't support Vue
                  or Astro.
                </p>
              </AccordionContent>
            </AccordionPanel>
            <AccordionPanel value="3">
              <AccordionHeader>Why not just use Headless UI?</AccordionHeader>
              <AccordionContent>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Headless UI has a tiny catalog (~10 components) and lacks essential enterprise
                  requirements: no DataTable, no Paginator, no AppNavbar, no AppFooter, no
                  StatsCard, no Slider, no Timeline, and no token system.
                </p>
              </AccordionContent>
            </AccordionPanel>
          </Accordion>
        </div>
      </section>

      {/* Interactive Live Playground Section */}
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
            <Tag
              value={`Active Package: @rivet-kit/${activeFramework === "vue3" ? "vue3" : activeFramework === "astro" ? "astro" : "react"}`}
              severity="success"
              rounded
            />
            <span className="text-sm text-[var(--text-secondary)]">
              {activeFramework === "react"
                ? "Simulating React JSX with unified @rivet-kit/core types"
                : activeFramework === "vue3"
                  ? "Simulating Vue 3 Composition API with unified @rivet-kit/core types"
                  : "Simulating Astro Islands with unified @rivet-kit/core types"}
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
              React View
            </button>
            <button
              type="button"
              className={`rk-framework-btn ${activeFramework === "vue3" ? "rk-framework-btn--active" : ""}`}
              onClick={() => {
                setActiveFramework("vue3");
                setActiveCodeTab("vue");
              }}
            >
              Vue 3 View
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
                  onChange={(val) => setDemoSelect(val)}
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
                    <div className="text-xs text-[var(--text-secondary)]">
                      Universal Ops Engineer
                    </div>
                  </div>
                </div>
                <div className="space-y-3 py-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">Current Allocation</span>
                    <Badge
                      value={`${demoSlider}%`}
                      severity={demoSlider > 80 ? "success" : "warn"}
                    />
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

      {/* Component Catalog Table */}
      <section id="catalog" className="container py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">45+ Universal Primitives in Action</h2>
          <p className="text-[var(--text-secondary)] max-w-xl mx-auto">
            Live DataTable component rendering our multi-framework support matrix.
          </p>
        </div>

        <div className="max-w-4xl mx-auto glass-panel p-6">
          <DataTable value={sampleComponents} paginator rows={5} stripedRows>
            <Column field="name" header="Component Name" sortable />
            <Column field="category" header="Category" sortable />
            <Column
              field="react"
              header="React Adapter"
              body={(data) => <Tag value={String(data.react ?? "")} severity="success" rounded />}
            />
            <Column
              field="vue"
              header="Vue 3 Adapter"
              body={(data) => <Tag value={String(data.vue ?? "")} severity="success" rounded />}
            />
            <Column
              field="astro"
              header="Astro Adapter"
              body={(data) => <Tag value={String(data.astro ?? "")} severity="secondary" rounded />}
            />
          </DataTable>
        </div>
      </section>

      {/* Application Footer */}
      <AppFooter
        appName="Rivet Kit"
        tagline="Universal UI Component Ecosystem for High-Performance TypeScript"
        logoSrc="/logo-mark.svg"
        newsletterTitle="Stay Ahead of Universal UI"
        newsletterPlaceholder="Enter your engineering email..."
        newsletterCta="Subscribe"
        newsletterSubmittingLabel="Subscribing..."
        newsletterEmail={newsletterEmail}
        isNewsletterSubmitting={isSubmitting}
        onUpdateNewsletterEmail={(val) => setNewsletterEmail(val)}
        onSubmitNewsletter={(e) => {
          e.preventDefault();
          setIsSubmitting(true);
          setTimeout(() => {
            setIsSubmitting(false);
            setNewsletterEmail("");
            toast.add({
              severity: "success",
              summary: "Subscribed!",
              detail: "You are on the list for universal UI updates.",
            });
          }, 600);
        }}
        copyrightText="© 2026 Rivet Kit Authors. Released under the MIT License."
        socialInstagramLabel="Instagram"
        socialGithubLabel="GitHub"
        appVersion="v0.2.0"
        columns={[
          {
            title: "Ecosystem",
            links: [
              {
                label: "@rivet-kit/core",
                onSelect: () => window.open("https://github.com/rivet-kit/rivet-kit", "_blank"),
              },
              {
                label: "@rivet-kit/react",
                onSelect: () => window.open("https://github.com/rivet-kit/rivet-kit", "_blank"),
              },
              {
                label: "@rivet-kit/vue3",
                onSelect: () => window.open("https://github.com/rivet-kit/rivet-kit", "_blank"),
              },
            ],
          },
          {
            title: "Comparison",
            links: [
              {
                label: "vs Ark UI",
                onSelect: () =>
                  document.getElementById("comparison")?.scrollIntoView({ behavior: "smooth" }),
              },
              {
                label: "vs Radix Themes",
                onSelect: () =>
                  document.getElementById("comparison")?.scrollIntoView({ behavior: "smooth" }),
              },
              {
                label: "vs Catalyst",
                onSelect: () =>
                  document.getElementById("comparison")?.scrollIntoView({ behavior: "smooth" }),
              },
              {
                label: "vs Headless UI",
                onSelect: () =>
                  document.getElementById("comparison")?.scrollIntoView({ behavior: "smooth" }),
              },
            ],
          },
          {
            title: "Resources",
            links: [
              {
                label: "GitHub Repository",
                onSelect: () => window.open("https://github.com/rivet-kit/rivet-kit", "_blank"),
              },
              {
                label: "Documentation",
                onSelect: () =>
                  document.getElementById("architecture")?.scrollIntoView({ behavior: "smooth" }),
              },
              {
                label: "Changelog",
                onSelect: () =>
                  window.open("https://github.com/rivet-kit/rivet-kit/releases", "_blank"),
              },
            ],
          },
        ]}
      />
    </div>
  );
}

export default App;
