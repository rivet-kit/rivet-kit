import { ref, type Ref } from "vue";

export type SortOrder = 1 | -1 | 0;

export interface UseSortReturn<T = Record<string, unknown>> {
  sortField: Ref<string | null>;
  sortOrder: Ref<SortOrder>;
  toggleSort: (field: string) => void;
  sortData: (data: T[]) => T[];
}

/**
 * Resolves a flat or dotted path property from an object.
 */
function getField(obj: unknown, field: string): unknown {
  if (!obj || typeof obj !== "object") return undefined;
  if (field in (obj as Record<string, unknown>)) {
    return (obj as Record<string, unknown>)[field];
  }
  const parts = field.split(".");
  let cur: unknown = obj;
  for (const p of parts) {
    if (cur && typeof cur === "object" && p in (cur as Record<string, unknown>)) {
      cur = (cur as Record<string, unknown>)[p];
    } else {
      return undefined;
    }
  }
  return cur;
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

  const sortData = (data: T[]): T[] => {
    if (!sortField.value || sortOrder.value === 0) {
      return data;
    }

    const field = sortField.value;
    const order = sortOrder.value;

    return [...data].sort((a, b) => {
      const valA = getField(a, field);
      const valB = getField(b, field);

      if (valA == null && valB == null) return 0;
      if (valA == null) return 1 * order;
      if (valB == null) return -1 * order;

      if (typeof valA === "string" && typeof valB === "string") {
        return valA.localeCompare(valB) * order;
      }

      if (valA < valB) return -1 * order;
      if (valA > valB) return 1 * order;
      return 0;
    });
  };

  return {
    sortField,
    sortOrder,
    toggleSort,
    sortData,
  };
}
