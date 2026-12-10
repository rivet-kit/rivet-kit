/**
 * Contract specification for individual table Column definitions within a DataTable.
 *
 * @template TData The shape of an individual row data record.
 * @template THeader Header slot or template node type.
 * @template TBody Body cell slot or template node type.
 */
export interface BaseColumnProps<
  TData = Record<string, unknown>,
  THeader = unknown,
  TBody = unknown,
> {
  /**
   * Property name key path within the data record extracted for this column.
   */
  field?: string;
  /**
   * Column title label or custom template node rendered in the header cell.
   */
  header?: string | THeader;
  /**
   * Whether users can click the column header to sort rows ascending or descending.
   * @default false
   */
  sortable?: boolean;
  /**
   * Alternate record property path used exclusively when sorting this column.
   */
  sortField?: string;
  /**
   * Custom comparator returning negative/zero/positive ordering for ascending sort.
   */
  sortFunction?: (a: TData, b: TData) => number;
  /**
   * Custom accessor returning the sortable value for each row.
   */
  sortValue?: (row: TData) => unknown;
  /**
   * Custom cell body template renderer function receiving the current row data record.
   */
  body?: ((data: TData) => TBody) | TBody;
}

/**
 * Convenience alias for BaseColumnProps.
 */
export type ColumnProps = BaseColumnProps;
