export interface BaseColumnProps {
  field?: string;
  header?: any;
  sortable?: boolean;
}

export interface BaseDataTableProps {
  value?: any[];
  paginator?: boolean;
  rows?: number;
  totalRecords?: number;
  first?: number;
  stripedRows?: boolean;
  tableStyle?: any;
}

export interface BaseDataViewProps {
  value?: any[];
  layout?: "list" | "grid";
  paginator?: boolean;
  rows?: number;
  totalRecords?: number;
  first?: number;
}

export interface BaseCarouselProps {
  value?: any[];
  numVisible?: number;
  numScroll?: number;
  circular?: boolean;
  autoplayInterval?: number;
}
