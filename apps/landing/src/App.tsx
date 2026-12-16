import { useState, useEffect, type FormEvent } from "react";
import { AppNavbar, AppFooter, Toast, useToast } from "@rivet-kit/react";
import { registerExternalIcons } from "./data/features";
import {
  FOOTER_COLUMNS,
  LOCALE_OPTIONS,
  NAVBAR_FRAMEWORKS,
  NAVBAR_LINKS,
  getInstallCommand,
} from "./data/navigation";
import { HeroSection, type SupportedFramework } from "./sections/HeroSection";
import { ArchitectureSection } from "./sections/ArchitectureSection";
import { ComparisonSection } from "./sections/ComparisonSection";
import { IconBrowserSection } from "./sections/IconBrowserSection";
import { PlaygroundSection } from "./sections/PlaygroundSection";
import { CatalogSection } from "./sections/CatalogSection";

registerExternalIcons();

/**
 * Root landing page application for Rivet Kit, composing the navbar, hero,
 * architecture preview, comparison matrix, icon browser, interactive playground,
 * component catalog, and global footer.
 */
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
    const cmd = getInstallCommand(activeFramework);
    navigator.clipboard.writeText(cmd);
    setCopiedCommand(true);
    toast.add({
      severity: "info",
      summary: "Command Copied!",
      detail: cmd,
      life: 2500,
    });
    setTimeout(() => setCopiedCommand(false), 2000);
  };

  const handleSubmitNewsletter = (e: FormEvent) => {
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
  };

  return (
    <div className={`min-h-screen ${theme === "light" ? "light" : ""}`}>
      <Toast />

      {/* Top Application Navbar */}
      <AppNavbar
        homeTo="#"
        brandName="Rivet Kit"
        logoSrc="./logo-mark.svg"
        locale={locale}
        localeOptions={LOCALE_OPTIONS}
        localeAriaLabel="Language Selection"
        themeIcon={theme === "dark" ? "moon" : "sun"}
        themeLabel={theme === "dark" ? "Dark Theme" : "Light Theme"}
        menuOpenLabel="Open navigation menu"
        menuCloseLabel="Close navigation menu"
        onToggleTheme={toggleTheme}
        onUpdateLocale={(val) => setLocale(val)}
        actions={
          <div className="rk-framework-toggle">
            {NAVBAR_FRAMEWORKS.map((fw) => (
              <button
                key={fw.id}
                type="button"
                className={`rk-framework-btn ${activeFramework === fw.id ? "rk-framework-btn--active" : ""}`}
                onClick={() => {
                  setActiveFramework(fw.id);
                  setActiveCodeTab(fw.codeTab);
                }}
              >
                {fw.label}
              </button>
            ))}
          </div>
        }
        links={NAVBAR_LINKS}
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
        tagline="Universal UI Component Standard across Web, Desktop & Server"
        logoSrc="./logo-mark.svg"
        newsletterTitle="Stay Ahead of Universal UI"
        newsletterPlaceholder="Enter your engineering email..."
        newsletterCta="Subscribe"
        newsletterSubmittingLabel="Subscribing..."
        newsletterEmail={newsletterEmail}
        isNewsletterSubmitting={isSubmitting}
        onUpdateNewsletterEmail={(val) => setNewsletterEmail(val)}
        onSubmitNewsletter={handleSubmitNewsletter}
        copyrightText="© 2026 Rivet Kit Authors. Released under the MIT License."
        socialInstagramLabel="Instagram"
        socialGithubLabel="GitHub"
        appVersion="v1.0.0"
        columns={FOOTER_COLUMNS}
      />
    </div>
  );
}

export default App;
