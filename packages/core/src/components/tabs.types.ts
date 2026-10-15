/**
 * Identifier value assigned to individual tab triggers and panels.
 */
export type TabValue = string | number;

/**
 * Root container contract for compound Tabs primitives across all framework adapters.
 */
export interface BaseTabsProps {
  /**
   * Controlled active tab identifier value (React).
   */
  value?: TabValue;
  /**
   * Two-way bound active tab identifier value (Vue `v-model`).
   */
  modelValue?: TabValue;
  /**
   * Initial uncontrolled default active tab identifier.
   */
  defaultValue?: TabValue;
}

/**
 * Individual interactive Tab button within a TabList.
 */
export interface BaseTabProps {
  /**
   * Identifier value corresponding to the matching TabPanel.
   */
  value: TabValue;
  /**
   * Whether the tab button is disabled and non-selectable.
   * @default false
   */
  disabled?: boolean;
}

/**
 * Tab list container with ARIA role='tablist' and keyboard arrow navigation.
 */
export interface BaseTabListProps {}

/**
 * Container wrapper for all TabPanel panes.
 */
export interface BaseTabPanelsProps {}

/**
 * Individual tab content region with ARIA role='tabpanel'.
 */
export interface BaseTabPanelProps {
  /**
   * Identifier value corresponding to the activating Tab trigger.
   */
  value: TabValue;
}
