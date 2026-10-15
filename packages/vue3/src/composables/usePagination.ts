import { ref, computed, type Ref, type ComputedRef } from "vue";

export interface UsePaginationReturn<T = Record<string, unknown>> {
  first: Ref<number>;
  rows: Ref<number>;
  page: ComputedRef<number>;
  pageCount: (totalRecords: number) => number;
  changePage: (newPage: number, totalRecords: number) => void;
  paginateData: (data: T[]) => T[];
}

export function usePagination<T = Record<string, unknown>>(
  initialFirst = 0,
  initialRows = 10,
): UsePaginationReturn<T> {
  const first = ref(initialFirst);
  const rows = ref(initialRows);

  const page = computed(() => Math.floor(first.value / (rows.value || 1)));

  const pageCount = (totalRecords: number): number => {
    return Math.ceil(totalRecords / (rows.value || 1)) || 1;
  };

  const changePage = (newPage: number, totalRecords: number): void => {
    const maxPages = pageCount(totalRecords);
    if (newPage < 0 || newPage >= maxPages) return;
    first.value = newPage * rows.value;
  };

  const paginateData = (data: T[]): T[] => {
    return data.slice(first.value, first.value + rows.value);
  };

  return {
    first,
    rows,
    page,
    pageCount,
    changePage,
    paginateData,
  };
}
