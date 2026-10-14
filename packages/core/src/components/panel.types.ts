export interface BasePanelProps<THeader = string | number | boolean | null | undefined> {
  header?: string | THeader;
  toggleable?: boolean;
  collapsed?: boolean;
}
