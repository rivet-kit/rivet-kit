/**
 * Contract specification for Card container components across all framework adapters.
 *
 * @template TContent The type of slots/content supported by the card header and footer.
 */
export interface BaseCardProps<TContent = string | number | boolean | null | undefined> {
  /**
   * Primary title displayed prominently at the head of the card.
   */
  title?: string | TContent;
  /**
   * Secondary subtitle displayed under the primary title.
   * @deprecated Use `subtitle` instead.
   */
  subTitle?: string | TContent;
  /**
   * Secondary subtitle displayed under the primary title.
   */
  subtitle?: string | TContent;
  /**
   * Header container or custom banner content placed above card body.
   */
  header?: string | TContent;
  /**
   * Footer action container or custom content placed at the base of the card.
   */
  footer?: string | TContent;
}
