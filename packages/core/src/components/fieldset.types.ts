export interface BaseFieldsetProps<TLegend = string | number | boolean | null | undefined> {
  legend?: string | TLegend;
  toggleable?: boolean;
  collapsed?: boolean;
}
