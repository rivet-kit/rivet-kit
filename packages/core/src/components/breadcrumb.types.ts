/**
 * Data item representing a single step link in a breadcrumb trail.
 */
export interface BaseBreadcrumbItem {
  /**
   * Text label for this breadcrumb step.
   */
  label?: string;
  /**
   * Destination URL string for standard anchor navigation.
   */
  url?: string;
  /**
   * Route name string for framework-specific routers.
   */
  route?: string;
  /**
   * Target path string for client-side routing (e.g. vue-router or react-router).
   */
  to?: string;
  /**
   * Name of an icon glyph to display alongside or instead of the label.
   */
  icon?: string;
  /**
   * Whether this individual breadcrumb step is disabled.
   * @default false
   */
  disabled?: boolean;
}

/**
 * Contract specification for Breadcrumb navigation bars across all framework adapters.
 */
export interface BaseBreadcrumbProps {
  /**
   * Array of sequential breadcrumb item models representing the page hierarchy.
   */
  model?: BaseBreadcrumbItem[];
  /**
   * Optional root home item displayed as the first anchor in the trail.
   */
  home?: BaseBreadcrumbItem;
}

/**
 * Convenience alias for BaseBreadcrumbItem.
 */
export type BreadcrumbItem = BaseBreadcrumbItem;
