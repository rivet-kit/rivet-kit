export interface BaseDrawerProps<THeader = string | number | boolean | null | undefined> {
  visible?: boolean;
  position?: "left" | "right" | "top" | "bottom";
  modal?: boolean;
  header?: string | THeader;
}
