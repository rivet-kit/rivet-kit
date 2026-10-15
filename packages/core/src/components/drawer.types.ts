/**
 * Contract specification for Drawer (Sidebar) slide-out panels across all framework adapters.
 *
 * @template THeader Custom header content or node type.
 */
export interface BaseDrawerProps<THeader = string | number | boolean | null | undefined> {
  /**
   * Whether the drawer panel is currently open and visible.
   * @default false
   */
  visible?: boolean;
  /**
   * Edge of the viewport where the drawer anchors and slides in from.
   * @default 'left'
   */
  position?: "left" | "right" | "top" | "bottom";
  /**
   * Whether to display a dimming backdrop overlay behind the drawer.
   * @default true
   */
  modal?: boolean;
  /**
   * Header title or custom content rendered at the top of the drawer.
   */
  header?: string | THeader;
  /**
   * Whether clicking the backdrop mask dismisses the drawer.
   * @default true
   */
  dismissableMask?: boolean;
  /**
   * Whether pressing Escape closes the drawer.
   * @default true
   */
  closeOnEscape?: boolean;
  /**
   * Whether document body scrolling is disabled when open.
   * @default true
   */
  blockScroll?: boolean;
  /**
   * Whether to render content through a DOM portal at document body level (React).
   * @default true
   */
  portal?: boolean;
  /**
   * Whether to render content through a Teleport target (Vue).
   * @default true
   */
  teleport?: boolean;
}
