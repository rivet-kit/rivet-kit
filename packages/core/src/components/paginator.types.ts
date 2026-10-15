/**
 * Event state emitted whenever pagination values or active pages change.
 */
export interface PaginatorPageState {
  /**
   * Zero-based index of the first record displayed on the current page.
   */
  first: number;
  /**
   * Number of rows displayed per page.
   */
  rows: number;
  /**
   * Zero-based index of the current active page.
   */
  page: number;
  /**
   * Total number of pages available given total records and row count.
   */
  pageCount: number;
}

/**
 * Contract specification for Paginator controls across all framework adapters.
 */
export interface BasePaginatorProps {
  /**
   * Number of rows displayed per page.
   * @default 10
   */
  rows?: number;
  /**
   * Total count of available records across all pages.
   * @default 0
   */
  totalRecords?: number;
  /**
   * Zero-based index of the first record displayed on the current page.
   * @default 0
   */
  first?: number;
  /**
   * Number of numeric page link buttons visible in the paginator bar.
   * @default 5
   */
  pageLinkSize?: number;
  /**
   * Array of integer choices for a rows-per-page dropdown selector.
   */
  rowsPerPageOptions?: number[];
  /**
   * Accessible aria-label for the Previous Page navigation button.
   */
  prevLabel?: string;
  /**
   * Accessible aria-label for the Next Page navigation button.
   */
  nextLabel?: string;
  /**
   * Accessible ARIA landmark navigation label for the entire paginator.
   */
  label?: string;
}
