export interface BaseColumnProps<
  TData = Record<string, unknown>,
  THeader = unknown,
  TBody = unknown,
> {
  field?: string;
  header?: string | THeader;
  sortable?: boolean;
  body?: ((data: TData) => TBody) | TBody;
}

export type ColumnProps = BaseColumnProps;
