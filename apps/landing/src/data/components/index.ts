import { layoutComponents } from "./layout";
import { formComponents } from "./forms";
import { dataDisplayComponents } from "./dataDisplay";
import { dataGridComponents } from "./dataGrid";
import { overlayAndPanelComponents } from "./overlays";
import { feedbackAndMediaComponents } from "./feedback";
import type { CatalogComponent } from "./types";

export { getStatusSeverity, type CatalogComponent } from "./types";
export {
  layoutComponents,
  formComponents,
  dataDisplayComponents,
  dataGridComponents,
  overlayAndPanelComponents,
  feedbackAndMediaComponents,
};

/**
 * Complete ordered list of Rivet Kit catalog components displayed on the landing page.
 */
export const allComponents: CatalogComponent[] = [
  ...layoutComponents,
  ...formComponents,
  ...dataDisplayComponents,
  ...dataGridComponents,
  ...overlayAndPanelComponents,
  ...feedbackAndMediaComponents,
];

/**
 * Alias for {@link allComponents} retained for backwards compatibility.
 */
export const sampleComponents = allComponents;
