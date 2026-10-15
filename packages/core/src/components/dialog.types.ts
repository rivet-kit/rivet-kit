/**
 * Contract specification for Dialog overlay modal components across all framework adapters.
 *
 * @template THeader Custom header content or node type.
 * @template TFooter Custom footer content or node type.
 */
export interface BaseDialogProps<
  THeader = string | number | boolean | null | undefined,
  TFooter = string | number | boolean | null | undefined,
> {
  /**
   * Whether the dialog is visible and mounted in the active view.
   * @default false
   */
  visible?: boolean;
  /**
   * Header title text or slot template displayed in the dialog title bar.
   */
  header?: string | THeader;
  /**
   * Footer action buttons or slot template displayed at the bottom of the dialog.
   */
  footer?: string | TFooter;
  /**
   * Whether to display a backdrop overlay masking the background content.
   * @default true
   */
  modal?: boolean;
  /**
   * Whether to render an explicit close icon button in the header.
   * @default true
   */
  closable?: boolean;
  /**
   * Whether clicking the modal backdrop mask closes the dialog.
   * @default false
   */
  dismissableMask?: boolean;
  /**
   * Whether pressing the Escape key dismisses the dialog.
   * @default true
   */
  closeOnEscape?: boolean;
  /**
   * Whether document body scrolling is locked while the dialog is visible.
   * @default true
   */
  blockScroll?: boolean;
  /**
   * Whether to render dialog content through a DOM portal at document body level (React).
   * @default true
   */
  portal?: boolean;
  /**
   * Whether to render dialog content through a Teleport target (Vue).
   * @default true
   */
  teleport?: boolean;
}
