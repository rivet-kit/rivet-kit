export interface PaginatorPageState {
  first: number;
  rows: number;
  page: number;
  pageCount: number;
}

export interface BasePaginatorProps {
  rows?: number;
  totalRecords?: number;
  first?: number;
  pageLinkSize?: number;
  rowsPerPageOptions?: number[];
  prevLabel?: string;
  nextLabel?: string;
  label?: string;
}
