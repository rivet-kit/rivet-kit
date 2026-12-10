const collatorCache = new Map<string, Intl.Collator>();

function getCollator(locale?: string): Intl.Collator {
  const key = locale ?? "";
  let collator = collatorCache.get(key);
  if (!collator) {
    collator = new Intl.Collator(locale, { numeric: true, sensitivity: "base" });
    collatorCache.set(key, collator);
  }
  return collator;
}

/**
 * Resolves a flat or dotted field path (e.g. `"meta.region"`) from a row record.
 */
export function getNestedFieldValue(obj: unknown, path?: string): unknown {
  if (!path || obj == null || typeof obj !== "object") return undefined;
  const record = obj as Record<string, unknown>;
  if (path in record) {
    return record[path];
  }
  const parts = path.split(".");
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === "object" && part in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return current;
}

/**
 * Formats a raw cell field value into safe display text, joining arrays without mutating them.
 */
export function formatCellValue(value: unknown): string {
  if (value == null) return "";
  if (Array.isArray(value)) {
    return value.map((item) => (item == null ? "" : String(item))).join(", ");
  }
  return String(value);
}

/**
 * Compares two cell values using natural numeric/string collation while keeping nullish values last.
 */
export function compareSortValues(
  valA: unknown,
  valB: unknown,
  order: 1 | -1,
  locale?: string,
): number {
  if (valA == null && valB == null) return 0;
  if (valA == null) return 1;
  if (valB == null) return -1;

  const normA = Array.isArray(valA) ? formatCellValue(valA) : valA;
  const normB = Array.isArray(valB) ? formatCellValue(valB) : valB;

  if (
    typeof normA === "number" &&
    typeof normB === "number" &&
    !Number.isNaN(normA) &&
    !Number.isNaN(normB)
  ) {
    return (normA - normB) * order;
  }

  if (normA instanceof Date && normB instanceof Date) {
    return (normA.getTime() - normB.getTime()) * order;
  }

  return getCollator(locale).compare(String(normA), String(normB)) * order;
}

/**
 * Configuration for sorting DataTable rows across adapters.
 */
export interface SortTableOptions<T = Record<string, unknown>> {
  sortField?: string | null;
  sortOrder: 1 | -1 | 0;
  sortFunction?: (a: T, b: T) => number;
  sortValue?: (row: T) => unknown;
  locale?: string;
}

/**
 * Returns rows sorted without mutating the source array, supporting custom comparators and sort keys.
 */
export function sortTableRows<T = Record<string, unknown>>(
  data: readonly T[],
  options: SortTableOptions<T>,
): T[] {
  const { sortField, sortOrder, sortFunction, sortValue, locale } = options;
  if (sortOrder === 0 || (!sortField && !sortFunction && !sortValue)) {
    return data as T[];
  }

  return [...data].sort((a, b) => {
    if (sortFunction) {
      return sortFunction(a, b) * sortOrder;
    }
    const valA = sortValue ? sortValue(a) : getNestedFieldValue(a, sortField ?? undefined);
    const valB = sortValue ? sortValue(b) : getNestedFieldValue(b, sortField ?? undefined);
    return compareSortValues(valA, valB, sortOrder, locale);
  });
}
