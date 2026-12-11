import type { CatalogComponent } from "./types";

/**
 * Tabular data grid and collection rendering primitives.
 */
export const dataGridComponents: CatalogComponent[] = [
  {
    name: "DataTable",
    category: "Data Grid",
    description:
      "Full-featured data grid supporting columns, pagination, striped rows, and custom cell templates.",
    useCase: "User management tables, database record viewers, audit logs, billing reports",
    docsSlug: "datatable",
    react: "Ready",
    vue: "Ready",
    astro: "Ready",
    svelte: "Ready",
    solid: "Ready",
  },
  {
    name: "Column",
    category: "Data Grid",
    description: "Declarative column definition for DataTable fields and custom cell bodies.",
    useCase: "Field mapping, column formatting, custom tag badges in tables",
    docsSlug: "column",
    react: "Ready",
    vue: "Ready",
    astro: "Ready",
    svelte: "Ready",
    solid: "Ready",
  },
  {
    name: "Paginator",
    category: "Data Grid",
    description: "Page navigation controller calculating total records, rows, and active pages.",
    useCase: "Data table pagination, search result paging, catalog browsing",
    docsSlug: "paginator",
    react: "Ready",
    vue: "Ready",
    astro: "Ready",
    svelte: "Ready",
    solid: "Ready",
  },
  {
    name: "DataView",
    category: "Data Grid",
    description: "Flexible list or responsive grid collection renderer with custom item templates.",
    useCase: "E-commerce product grids, media card collections, directory lists",
    docsSlug: "dataview",
    react: "Ready",
    vue: "Ready",
    astro: "Ready",
    svelte: "Ready",
    solid: "Ready",
  },
  {
    name: "Carousel",
    category: "Data Grid",
    description:
      "Horizontally scrollable carousel slider with item templates and prev/next controls.",
    useCase: "Featured product showcases, customer testimonial rotators, media galleries",
    docsSlug: "carousel",
    react: "Ready",
    vue: "Ready",
    astro: "Ready",
    svelte: "Ready",
    solid: "Ready",
  },
];
