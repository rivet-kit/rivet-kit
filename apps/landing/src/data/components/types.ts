/**
 * Metadata describing a single Rivet Kit component in the landing page catalog.
 */
export interface CatalogComponent {
  /** Component display name (e.g. `"Button"`, `"DataTable"`). */
  name: string;
  /** Logical catalog category used for filtering. */
  category: string;
  /** Concise summary of the component's capabilities. */
  description: string;
  /** Representative enterprise use cases for the component. */
  useCase: string;
  /** URL slug for the component's documentation page. */
  docsSlug: string;
  /** Readiness status for `@rivet-kit/react`. */
  react: string;
  /** Readiness status for `@rivet-kit/vue3`. */
  vue: string;
  /** Readiness status for `@rivet-kit/astro`. */
  astro: string;
  /** Readiness status for `@rivet-kit/svelte`. */
  svelte: string;
  /** Readiness status for `@rivet-kit/solid`. */
  solid: string;
  /** Optional readiness status for the Rust crate (`crates/rivet-kit`). */
  rust?: string;
  /** Optional readiness status for the Go module (`pkg/rivetkit`). */
  go?: string;
}

/**
 * Maps a component readiness status label to a semantic Rivet Kit Tag severity.
 *
 * @param status - Readiness label such as `"Ready"`, `"Island"`, `"Codegen"`, or `"Preview"`.
 * @returns Semantic severity token for `<Tag severity={...} />`.
 */
export const getStatusSeverity = (status: string): "success" | "info" | "warn" | "secondary" => {
  switch (status) {
    case "Ready":
    case "Native":
      return "success";
    case "Hybrid":
    case "Codegen":
    case "Island":
      return "info";
    case "Styling In Progress":
      return "warn";
    case "Preview":
    default:
      return "secondary";
  }
};
