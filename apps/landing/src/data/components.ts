export interface CatalogComponent {
  name: string;
  category: string;
  react: string;
  vue: string;
  astro: string;
  svelte: string;
  solid: string;
}

export const getStatusSeverity = (status: string): "success" | "info" | "warn" | "secondary" => {
  switch (status) {
    case "Ready":
      return "success";
    case "Hybrid":
    case "Island":
      return "info";
    case "Styling In Progress":
      return "warn";
    case "Preview":
    default:
      return "secondary";
  }
};

export const sampleComponents: CatalogComponent[] = [
  {
    name: "AppNavbar",
    category: "Application Layout",
    react: "Ready",
    vue: "Ready",
    astro: "Preview",
    svelte: "Preview",
    solid: "Preview",
  },
  {
    name: "AppFooter",
    category: "Application Layout",
    react: "Ready",
    vue: "Ready",
    astro: "Preview",
    svelte: "Preview",
    solid: "Preview",
  },
  {
    name: "Button & RkButton",
    category: "Form & Actions",
    react: "Ready",
    vue: "Ready",
    astro: "Preview",
    svelte: "Preview",
    solid: "Preview",
  },
  {
    name: "HfIcon & RkIcon (Pictogrammers)",
    category: "Media & Icons",
    react: "Ready",
    vue: "Ready",
    astro: "Preview",
    svelte: "Preview",
    solid: "Preview",
  },
  {
    name: "Card & RkCard",
    category: "Data Display",
    react: "Styling In Progress",
    vue: "Ready",
    astro: "Preview",
    svelte: "Preview",
    solid: "Preview",
  },
  {
    name: "Badge & RkBadge",
    category: "Data Display",
    react: "Styling In Progress",
    vue: "Ready",
    astro: "Preview",
    svelte: "Preview",
    solid: "Preview",
  },
  {
    name: "StatsCard & RkStatsCard",
    category: "Data Display",
    react: "Styling In Progress",
    vue: "Ready",
    astro: "Preview",
    svelte: "Preview",
    solid: "Preview",
  },
  {
    name: "DataTable",
    category: "Data Grid",
    react: "Ready",
    vue: "Ready",
    astro: "Hybrid",
    svelte: "Hybrid",
    solid: "Hybrid",
  },
  {
    name: "Toast & useToast",
    category: "Feedback",
    react: "Styling In Progress",
    vue: "Ready",
    astro: "Island",
    svelte: "Preview",
    solid: "Preview",
  },
];
