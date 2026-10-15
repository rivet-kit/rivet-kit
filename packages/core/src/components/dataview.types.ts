/**
 * Contract specification for flexible DataView list and grid components across all framework adapters.
 *
 * @template TItem The shape of an individual item in the data collection.
 */
export interface BaseDataViewProps<TItem = Record<string, unknown>> {
  /**
   * Array of data records to display within the view.
   */
  value?: TItem[];
  /**
   * Presentation layout mode ('list' or 'grid').
   * @default 'list'
   */
  layout?: "list" | "grid";
  /**
   * Whether to display an integrated pagination bar below the collection.
   * @default false
   */
  paginator?: boolean;
  /**
   * Number of items displayed per page when pagination is enabled.
   * @default 10
   */
  rows?: number;
  /**
   * Total count of available records when performing server-side pagination.
   */
  totalRecords?: number;
  /**
   * Zero-based index of the first record displayed on the current active page.
   * @default 0
   */
  first?: number;
}

/**
 * Convenience alias for BaseDataViewProps.
 */
export type DataViewProps = BaseDataViewProps;
