import { AppFooter, AppNavbar, Badge, HfIcon, InputNumber, InputText } from "@rivet-kit/react";
import type { ComponentDoc } from "../docTypes";

/** Component documentation entries (group 5). */
export const group5Docs: ComponentDoc[] = [
  {
    id: "drawer",
    name: "Drawer",
    category: "Overlays",
    description:
      "Slide-over side panel overlay with focus trapping, scroll locking, and Escape dismissal.",
    defaultControls: {
      variant: "right",
      text: "Inspector Drawer",
    },
    availableVariants: ["left", "right", "top", "bottom"],
    props: [
      {
        name: "visible",
        type: "boolean",
        defaultValue: "false",
        description: "Controls drawer visibility",
      },
      {
        name: "position",
        type: "'left' | 'right' | 'top' | 'bottom'",
        defaultValue: "'left'",
        description: "Edge anchor position",
      },
      { name: "header", type: "string", description: "Drawer title header" },
      { name: "onHide", type: "() => void", description: "Close handler" },
    ],
    renderPreview: () => (
      <div
        style={{
          padding: "1rem",
          border: "1px dashed var(--hf-border)",
          borderRadius: "var(--hf-radius-md)",
        }}
      >
        <Badge value="Slide-Out Drawer Ready" severity="info" />
      </div>
    ),
    generateReactCode: (controls) =>
      `<Drawer visible={open} position="${controls.variant || "right"}" header="${controls.text || "Inspector Drawer"}" onHide={() => setOpen(false)}>
  <p>Drawer panel content</p>
</Drawer>`,
    generateVueCode: (controls) =>
      `<Drawer v-model:visible="open" position="${controls.variant || "right"}" header="${controls.text || "Inspector Drawer"}">
  <p>Drawer panel content</p>
</Drawer>`,
  },
  {
    id: "app-navbar",
    name: "AppNavbar",
    category: "Data & Layout",
    description:
      "Responsive application navigation header with brand identity, navigation links, locale selector, and mobile drawer.",
    defaultControls: {
      text: "Rivet Cloud",
    },
    props: [
      {
        name: "brandName",
        type: "string",
        defaultValue: "'Rivet'",
        description: "Application brand title",
      },
      { name: "links", type: "AppNavbarLink[]", description: "Navigation links" },
      { name: "locale", type: "string", description: "Active locale code" },
      { name: "localeOptions", type: "AppNavbarLocaleOption[]", description: "Available locales" },
    ],
    renderPreview: (controls) => (
      <div style={{ width: "100%" }}>
        <AppNavbar
          homeTo="#home"
          brandName={controls.text || "Rivet Cloud"}
          links={[
            { label: "Dashboard", href: "#dashboard", active: true },
            { label: "Deployments", href: "#deployments" },
          ]}
          locale="en"
          localeOptions={[
            { label: "EN", value: "en" },
            { label: "DE", value: "de" },
          ]}
          localeAriaLabel="Select Language"
          themeIcon="sun"
          themeLabel="Toggle Theme"
          menuOpenLabel="Open Navigation Menu"
          menuCloseLabel="Close Navigation Menu"
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<AppNavbar
  brandName="${controls.text || "Rivet Cloud"}"
  links={[{ label: "Dashboard", href: "/dashboard", active: true }]}
  locale="en"
  localeOptions={[{ label: "EN", value: "en" }]}
  localeAriaLabel="Select Language"
  themeIcon="sun"
  themeLabel="Toggle Theme"
  menuOpenLabel="Open Navigation Menu"
  menuCloseLabel="Close Navigation Menu"
/>`,
    generateVueCode: (controls) =>
      `<AppNavbar
  brand-name="${controls.text || "Rivet Cloud"}"
  :links="[{ label: 'Dashboard', href: '/dashboard', active: true }]"
  locale="en"
  :locale-options="[{ label: 'EN', value: 'en' }]"
  locale-aria-label="Select Language"
  theme-icon="sun"
  theme-label="Toggle Theme"
  menu-open-label="Open Navigation Menu"
  menu-close-label="Close Navigation Menu"
/>`,
  },
  {
    id: "app-footer",
    name: "AppFooter",
    category: "Data & Layout",
    description:
      "Structured application footer with multi-column navigation links, newsletter signup, and social links.",
    defaultControls: {
      text: "Rivet Kit",
    },
    props: [
      { name: "appName", type: "string", description: "Application brand name" },
      { name: "tagline", type: "string", description: "Brand tagline description" },
      { name: "columns", type: "AppFooterColumn[]", description: "Footer link columns" },
    ],
    renderPreview: (controls) => (
      <div style={{ width: "100%" }}>
        <AppFooter
          appName={controls.text || "Rivet Kit"}
          tagline="Universal Design System & UI Primitives"
          columns={[
            {
              title: "Platform",
              links: [
                { label: "Components", onSelect: () => {} },
                { label: "Design Tokens", onSelect: () => {} },
              ],
            },
          ]}
          newsletterTitle="Release Updates"
          newsletterPlaceholder="developer@example.com"
          newsletterCta="Subscribe"
          newsletterSubmittingLabel="Subscribing..."
          newsletterEmail=""
          copyrightText="© 2026 Rivet Kit"
          socialInstagramLabel="Instagram"
          socialGithubLabel="GitHub"
          appVersion="1.0.0"
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<AppFooter
  appName="${controls.text || "Rivet Kit"}"
  tagline="Universal Design System"
  columns={[{ title: "Platform", links: [{ label: "Components" }] }]}
  newsletterTitle="Release Updates"
  newsletterPlaceholder="developer@example.com"
  newsletterCta="Subscribe"
  copyrightText="© 2026 Rivet Kit"
  socialInstagramLabel="Instagram"
  socialGithubLabel="GitHub"
/>`,
    generateVueCode: (controls) =>
      `<AppFooter
  app-name="${controls.text || "Rivet Kit"}"
  tagline="Universal Design System"
  :columns="[{ title: 'Platform', links: [{ label: 'Components' }] }]"
  newsletter-title="Release Updates"
  newsletter-placeholder="developer@example.com"
  newsletter-cta="Subscribe"
  copyright-text="© 2026 Rivet Kit"
  social-instagram-label="Instagram"
  social-github-label="GitHub"
/>`,
  },
  {
    id: "hf-icon",
    name: "HfIcon",
    category: "Displays",
    description:
      "Zero-dependency SVG icon renderer supporting 48 built-in glyphs, semantic tokens, and external SVG paths.",
    defaultControls: {
      variant: "sun",
    },
    availableVariants: ["sun", "moon", "check", "search", "user", "chartBar", "sparkles", "shield"],
    props: [
      {
        name: "name",
        type: "IconName | string",
        description: "Built-in glyph name or custom SVG path",
      },
      { name: "token", type: "IconToken", description: "Semantic icon token" },
      {
        name: "size",
        type: "number | string",
        defaultValue: "20",
        description: "Width and height in px or CSS units",
      },
    ],
    renderPreview: (controls) => (
      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <HfIcon name={(controls.variant as "sun") || "sun"} size={28} />
      </div>
    ),
    generateReactCode: (controls) => `<HfIcon name="${controls.variant || "sun"}" size={28} />`,
    generateVueCode: (controls) => `<HfIcon name="${controls.variant || "sun"}" :size="28" />`,
  },
  {
    id: "input-text",
    name: "InputText",
    category: "Forms",
    description:
      "Accessible text input field with support for placeholder, disabled state, and error indicators.",
    defaultControls: {
      size: "md",
      disabled: false,
      text: "Sample Input",
    },
    availableSizes: ["sm", "md", "lg"],
    hasDisabled: true,
    props: [
      { name: "value", type: "string", description: "Controlled input value" },
      { name: "placeholder", type: "string", description: "Placeholder hint text" },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Prevents text entry",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        defaultValue: "'md'",
        description: "Height and font size scale",
      },
      { name: "onChange", type: "(e: ChangeEvent) => void", description: "Change callback" },
    ],
    renderPreview: (controls) => (
      <div style={{ maxWidth: "320px", width: "100%" }}>
        <InputText
          placeholder={controls.text || "Enter information..."}
          size={controls.size}
          disabled={controls.disabled}
          aria-label="Demo Input"
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<InputText
  placeholder="${controls.text || "Enter information..."}"
  size="${controls.size || "md"}"${controls.disabled ? "\n  disabled" : ""}
  value={value}
  onChange={(e) => setValue(e.target.value)}
  aria-label="Demo Input"
/>`,
    generateVueCode: (controls) =>
      `<InputText
  v-model="value"
  placeholder="${controls.text || "Enter information..."}"
  size="${controls.size || "md"}"${controls.disabled ? '\n  :disabled="true"' : ""}
  aria-label="Demo Input"
/>`,
  },
  {
    id: "input-number",
    name: "InputNumber",
    category: "Forms",
    description: "Numeric input field with min, max, and step validation.",
    defaultControls: {
      disabled: false,
    },
    hasDisabled: true,
    props: [
      { name: "value", type: "number", description: "Numeric value" },
      { name: "min", type: "number", description: "Minimum allowed value" },
      { name: "max", type: "number", description: "Maximum allowed value" },
      { name: "step", type: "number", defaultValue: "1", description: "Increment step" },
    ],
    renderPreview: (controls) => (
      <div style={{ maxWidth: "240px", width: "100%" }}>
        <InputNumber
          value={42}
          min={0}
          max={100}
          disabled={controls.disabled}
          aria-label="Numeric Quantity"
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<InputNumber value={count} min={0} max={100}${controls.disabled ? " disabled" : ""} onChange={setCount} aria-label="Numeric Quantity" />`,
    generateVueCode: (controls) =>
      `<InputNumber v-model="count" :min="0" :max="100"${controls.disabled ? ' :disabled="true"' : ""} aria-label="Numeric Quantity" />`,
  },
];
