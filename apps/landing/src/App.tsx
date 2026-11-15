// @ts-nocheck
import { useState, useEffect } from "react";
import { AppNavbar, AppFooter, Toast, useToast } from "@rivet-kit/react";
import { registerExternalIcons } from "./data/features";
import { HeroSection, type SupportedFramework } from "./sections/HeroSection";
import { ArchitectureSection } from "./sections/ArchitectureSection";
import { ComparisonSection } from "./sections/ComparisonSection";
import { IconBrowserSection } from "./sections/IconBrowserSection";
import { PlaygroundSection } from "./sections/PlaygroundSection";
import { CatalogSection } from "./sections/CatalogSection";

registerExternalIcons();

export function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [locale, setLocale] = useState("en");
  const [activeFramework, setActiveFramework] = useState<SupportedFramework>("react");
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

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const showDemoToast = () => {
    toast.add({
      severity: "success",
      summary: "Universal Contract Verified",
      detail: `Running flawlessly in @rivet-kit/${activeFramework}!`,
      life: 3500,
    });
  };

  const handleCopyCommand = () => {
    const pkg = `@rivet-kit/${activeFramework}`;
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
        }
        links={[
          { label: "Architecture", href: "#architecture", active: true },
          { label: "Comparison", href: "#comparison" },
          { label: "Extensible Icons", href: "#icons" },
          { label: "Playground", href: "#playground" },
          { label: "Catalog", href: "#catalog" },
        ]}
      />

      <HeroSection
        activeFramework={activeFramework}
        copiedCommand={copiedCommand}
        setActiveFramework={setActiveFramework}
        setActiveCodeTab={setActiveCodeTab}
        handleCopyCommand={handleCopyCommand}
        showDemoToast={showDemoToast}
      />

      <ArchitectureSection
        activeCodeTab={activeCodeTab}
        setActiveCodeTab={setActiveCodeTab}
        setActiveFramework={setActiveFramework}
      />

      <ComparisonSection />

      <IconBrowserSection />

      <PlaygroundSection
        activeFramework={activeFramework}
        setActiveFramework={setActiveFramework}
        setActiveCodeTab={setActiveCodeTab}
        demoInput={demoInput}
        setDemoInput={setDemoInput}
        demoSelect={demoSelect}
        setDemoSelect={setDemoSelect}
        demoSwitch={demoSwitch}
        setDemoSwitch={setDemoSwitch}
        demoSlider={demoSlider}
        setDemoSlider={setDemoSlider}
        demoRating={demoRating}
        setDemoRating={setDemoRating}
        showDemoToast={showDemoToast}
      />

      <CatalogSection />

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
