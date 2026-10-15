/**
 * Contract specification for collapsible Panel card containers across all framework adapters.
 *
 * @template THeader Custom header content or node type.
 */
export interface BasePanelProps<THeader = string | number | boolean | null | undefined> {
  /**
   * Header title text or template displayed at the head of the panel.
   */
  header?: string | THeader;
  /**
   * Whether the panel can be expanded and collapsed via a toggle trigger.
   * @default false
   */
  toggleable?: boolean;
  /**
   * Controlled collapsed state of the panel.
   * @default false
   */
  collapsed?: boolean;
}
