/**
 * Contract specification for DataTable tabular presentation components across all framework adapters.
 *
 * @template TData The shape of individual row records.
 */
export interface BaseDataTableProps<TData = Record<string, unknown>> {
  /**
   * Array of data records displayed across rows in the table.
   */
  value?: TData[];
  /**
   * Whether to display an integrated pagination bar below the table.
   * @default false
   */
  paginator?: boolean;
  /**
   * Maximum count of rows rendered per page when paginator is enabled.
   * @default 10
   */
  rows?: number;
  /**
   * Total count of available records across all pages when performing server-side pagination.
   */
  totalRecords?: number;
  /**
   * Zero-based index of the first record displayed on the current active page.
   * @default 0
   */
  first?: number;
  /**
   * Whether alternating rows display contrasting background fills.
   * @default false
   */
  stripedRows?: boolean;
  /**
   * Inline CSS styles or style dictionary applied to the internal table element.
   */
  tableStyle?: Record<string, string | number> | string;
  /**
   * Active sort column field or sort key in controlled mode.
   */
  sortField?: string | null;
  /**
   * Active sort direction in controlled mode (1 = ascending, -1 = descending, 0 = none).
   */
  sortOrder?: 1 | -1 | 0;
  /**
   * Whether column filter popovers portal into `document.body` to avoid container clipping.
   * @default true
   */
  teleport?: boolean;
}

/**
 * Convenience alias for BaseDataTableProps.
 */
export type DataTableProps<TData = Record<string, unknown>> = BaseDataTableProps<TData>;
