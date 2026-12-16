import type { SupportedFramework } from "../sections/HeroSection";

/** Navbar framework toggle definition. */
export interface NavbarFrameworkItem {
  id: SupportedFramework;
  label: string;
  codeTab: string;
}

/** Navbar locale selector option. */
export type LocaleOption = {
  label: string;
  value: string;
};

/** Top-level navbar navigation link. */
export interface NavbarLinkItem {
  label: string;
  href: string;
  active?: boolean;
}

/** Footer link item. */
export interface FooterLinkItem {
  label: string;
  onSelect: () => void;
}

/** Footer column definition. */
export interface FooterColumnItem {
  title: string;
  links: FooterLinkItem[];
}

export const LOCALE_OPTIONS: LocaleOption[] = [
  { label: "English", value: "en" },
  { label: "Deutsch", value: "de" },
  { label: "Français", value: "fr" },
];

export const NAVBAR_LINKS: NavbarLinkItem[] = [
  { label: "Architecture", href: "#architecture", active: true },
  { label: "Comparison", href: "#comparison" },
  { label: "Extensible Icons", href: "#icons" },
  { label: "Playground", href: "#playground" },
  { label: "Catalog", href: "#catalog" },
];

export const NAVBAR_FRAMEWORKS: NavbarFrameworkItem[] = [
  { id: "react", label: "React", codeTab: "react" },
  { id: "vue3", label: "Vue 3", codeTab: "vue" },
  { id: "astro", label: "Astro", codeTab: "core" },
  { id: "svelte", label: "Svelte", codeTab: "core" },
  { id: "solid", label: "Solid", codeTab: "solid" },
  { id: "rust", label: "Rust", codeTab: "rust" },
  { id: "go", label: "Go", codeTab: "go" },
];

/** Returns the CLI installation command for the given target framework. */
export function getInstallCommand(framework: SupportedFramework): string {
  if (framework === "rust") {
    return "cargo add rivet-kit";
  }
  if (framework === "go") {
    return "go get github.com/rivet-kit/rivet-kit/pkg/rivetkit";
  }
  return `npm install @rivet-kit/${framework} @rivet-kit/core`;
}

function openExternal(url: string): void {
  window.open(url, "_blank");
}

function scrollToSection(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

const GITHUB_BASE = "https://github.com/rivet-kit/rivet-kit";

export const FOOTER_COLUMNS: FooterColumnItem[] = [
  {
    title: "Web Packages",
    links: [
      {
        label: "@rivet-kit/core",
        onSelect: () => openExternal(`${GITHUB_BASE}/tree/main/packages/core`),
      },
      {
        label: "@rivet-kit/react",
        onSelect: () => openExternal(`${GITHUB_BASE}/tree/main/packages/react`),
      },
      {
        label: "@rivet-kit/vue3",
        onSelect: () => openExternal(`${GITHUB_BASE}/tree/main/packages/vue3`),
      },
      {
        label: "@rivet-kit/svelte",
        onSelect: () => openExternal(`${GITHUB_BASE}/tree/main/packages/svelte`),
      },
      {
        label: "@rivet-kit/astro",
        onSelect: () => openExternal(`${GITHUB_BASE}/tree/main/packages/astro`),
      },
      {
        label: "@rivet-kit/solid",
        onSelect: () => openExternal(`${GITHUB_BASE}/tree/main/packages/solid`),
      },
    ],
  },
  {
    title: "Native & Backend",
    links: [
      {
        label: "Rust (crates/rivet-kit)",
        onSelect: () => openExternal(`${GITHUB_BASE}/tree/main/crates/rivet-kit`),
      },
      {
        label: "Go (pkg/rivetkit)",
        onSelect: () => openExternal(`${GITHUB_BASE}/tree/main/pkg/rivetkit`),
      },
      {
        label: "Universal Manifest (JSON)",
        onSelect: () => openExternal(`${GITHUB_BASE}/blob/main/rivet-kit-manifest.json`),
      },
    ],
  },
  {
    title: "Comparison",
    links: [
      { label: "vs Ark UI", onSelect: () => scrollToSection("comparison") },
      { label: "vs Radix Themes", onSelect: () => scrollToSection("comparison") },
      { label: "vs Catalyst", onSelect: () => scrollToSection("comparison") },
      { label: "vs Headless UI", onSelect: () => scrollToSection("comparison") },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "GitHub Repository", onSelect: () => openExternal(GITHUB_BASE) },
      { label: "Documentation", onSelect: () => scrollToSection("architecture") },
      { label: "Changelog", onSelect: () => openExternal(`${GITHUB_BASE}/releases`) },
    ],
  },
];
