import type { CatalogComponent } from "./types";

/**
 * Application-level layout and navigation primitives.
 */
export const layoutComponents: CatalogComponent[] = [
  {
    name: "AppNavbar",
    category: "Application Layout",
    description:
      "Responsive top navigation bar with brand, links, locale selector, theme toggle & mobile drawer.",
    useCase: "Enterprise SaaS top navigation, marketing site headers, multi-tenant portal headers",
    docsSlug: "app-navbar",
    react: "Ready",
    vue: "Ready",
    astro: "Ready",
    svelte: "Ready",
    solid: "Ready",
  },
  {
    name: "AppFooter",
    category: "Application Layout",
    description:
      "Multi-column global footer with newsletter subscription form and social media links.",
    useCase: "Application footer, marketing site footers, terms and licensing legal sections",
    docsSlug: "app-footer",
    react: "Ready",
    vue: "Ready",
    astro: "Ready",
    svelte: "Ready",
    solid: "Ready",
  },
  {
    name: "Toolbar",
    category: "Application Layout",
    description: "Grouped action toolbar with start, center, and end slot partitions.",
    useCase: "Table action bars, document editor top strips, canvas view controls",
    docsSlug: "toolbar",
    react: "Ready",
    vue: "Ready",
    astro: "Ready",
    svelte: "Ready",
    solid: "Ready",
  },
  {
    name: "Breadcrumb",
    category: "Application Layout",
    description: "Hierarchical navigational breadcrumb trail with home icon and separator styling.",
    useCase: "Deep route navigation, nested portal hierarchies, documentation tree trails",
    docsSlug: "breadcrumb",
    react: "Ready",
    vue: "Ready",
    astro: "Ready",
    svelte: "Ready",
    solid: "Ready",
    rust: "Codegen",
    go: "Codegen",
  },
  {
    name: "Divider",
    category: "Application Layout",
    description:
      "Visual separator with optional aligned text label and horizontal/vertical orientations.",
    useCase: "Section separators, form dividers, 'OR' login splitters",
    docsSlug: "divider",
    react: "Ready",
    vue: "Ready",
    astro: "Ready",
    svelte: "Ready",
    solid: "Ready",
  },
];
