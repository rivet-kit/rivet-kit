/**
 * Event object passed to menu item command click handlers.
 *
 * @template TItem The menu item model type.
 */
export interface MenuItemCommandEvent<TItem = BaseMenuItem> {
  /**
   * Original mouse or keyboard event that triggered the menu command.
   */
  originalEvent?: unknown;
  /**
   * The menu item data object that was selected.
   */
  item?: TItem;
}

/**
 * Data item model representing an option, link, or sub-menu in a Menu component.
 */
export interface BaseMenuItem {
  /**
   * Text label displayed for the menu entry.
   */
  label?: string;
  /**
   * Name of an icon glyph displayed next to the label.
   */
  icon?: string;
  /**
   * External destination URL for anchor navigation.
   */
  url?: string;
  /**
   * Target path for client-side routing.
   */
  to?: string;
  /**
   * Callback function invoked when the menu item is clicked or activated with Enter/Space.
   */
  command?: (event?: MenuItemCommandEvent) => void;
  /**
   * Whether the menu item is disabled and non-selectable.
   * @default false
   */
  disabled?: boolean;
  /**
   * Whether to render this item as a divider line rather than an interactive option.
   * @default false
   */
  separator?: boolean;
  /**
   * Array of child menu items for nested sub-menus.
   */
  items?: BaseMenuItem[];
}

/**
 * Contract specification for Menu components across all framework adapters.
 */
export interface BaseMenuProps {
  /**
   * Hierarchical list of menu items to render.
   */
  model?: BaseMenuItem[];
  /**
   * Whether the menu acts as a floating popup anchored to a target trigger rather than an inline list.
   * @default false
   */
  popup?: boolean;
}

/**
 * Convenience alias for BaseMenuItem.
 */
export type MenuItem = BaseMenuItem;
