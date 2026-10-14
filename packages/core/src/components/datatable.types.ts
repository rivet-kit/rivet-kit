export interface BaseDataTableProps<TData = Record<string, unknown>> {
  value?: TData[];
  paginator?: boolean;
  rows?: number;
  totalRecords?: number;
  first?: number;
  stripedRows?: boolean;
  tableStyle?: Record<string, string | number> | string;
}

export type DataTableProps = BaseDataTableProps;
