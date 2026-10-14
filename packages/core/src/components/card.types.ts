export interface BaseCardProps<TContent = string | number | boolean | null | undefined> {
  title?: string | TContent;
  subTitle?: string | TContent;
  subtitle?: string | TContent;
  header?: string | TContent;
  footer?: string | TContent;
}
