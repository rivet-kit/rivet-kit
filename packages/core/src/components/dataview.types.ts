export interface BaseDataViewProps<TItem = Record<string, unknown>> {
  value?: TItem[];
  layout?: "list" | "grid";
  paginator?: boolean;
  rows?: number;
  totalRecords?: number;
  first?: number;
}

export type DataViewProps = BaseDataViewProps;
