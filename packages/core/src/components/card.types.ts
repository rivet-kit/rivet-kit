export interface BaseCardProps<TContent = string | number | boolean | null | undefined> {
  title?: string | TContent;
  /**
   * @deprecated Use `subtitle` instead.
   */
  subTitle?: string | TContent;
  subtitle?: string | TContent;
  header?: string | TContent;
  footer?: string | TContent;
}
