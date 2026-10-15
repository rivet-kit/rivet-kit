/**
 * Contract specification for collapsible Fieldset containers across all framework adapters.
 *
 * @template TLegend Custom legend content or node type.
 */
export interface BaseFieldsetProps<TLegend = string | number | boolean | null | undefined> {
  /**
   * Legend header title or template displayed at the fieldset border opening.
   */
  legend?: string | TLegend;
  /**
   * Whether the fieldset can be collapsed by clicking the legend.
   * @default false
   */
  toggleable?: boolean;
  /**
   * Controlled collapsed state of the fieldset body.
   * @default false
   */
  collapsed?: boolean;
}
