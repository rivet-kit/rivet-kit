import { ref, type Ref } from "vue";
import { sortTableRows } from "@rivet-kit/core";

export type SortOrder = 1 | -1 | 0;

export interface SortDataOptions<T = Record<string, unknown>> {
  sortKey?: string;
  sortFunction?: (a: T, b: T) => number;
  sortValue?: (row: T) => unknown;
  locale?: string;
}

export interface UseSortReturn<T = Record<string, unknown>> {
  sortField: Ref<string | null>;
  sortOrder: Ref<SortOrder>;
  toggleSort: (field: string) => void;
  sortData: (data: T[], options?: SortDataOptions<T>) => T[];
}

export function useSort<T = Record<string, unknown>>(
  initialField: string | null = null,
  initialOrder: SortOrder = 0,
): UseSortReturn<T> {
  const sortField = ref<string | null>(initialField);
  const sortOrder = ref<SortOrder>(initialOrder);

  const toggleSort = (field: string) => {
    if (sortField.value === field) {
      if (sortOrder.value === 1) {
        sortOrder.value = -1;
      } else if (sortOrder.value === -1) {
        sortOrder.value = 0;
        sortField.value = null;
      } else {
        sortOrder.value = 1;
      }
    } else {
      sortField.value = field;
      sortOrder.value = 1;
    }
  };

  const sortData = (data: T[], options?: SortDataOptions<T>): T[] => {
    if (!sortField.value || sortOrder.value === 0) {
      return data;
    }

    return sortTableRows(data, {
      sortField: options?.sortKey ?? sortField.value,
      sortOrder: sortOrder.value,
      sortFunction: options?.sortFunction,
      sortValue: options?.sortValue,
      locale: options?.locale,
    });
  };

  return {
    sortField,
    sortOrder,
    toggleSort,
    sortData,
  };
}
