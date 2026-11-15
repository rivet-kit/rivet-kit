import React, { useState, useEffect, useRef, useMemo } from "react";
import type { BaseDataTableProps } from "@rivet-kit/core";
import { Paginator } from "./Paginator";
import { HfIcon } from "./HfIcon";
import type { ColumnProps } from "./Column";

export { Column, type ColumnProps } from "./Column";
export { DataView, type DataViewProps } from "./DataView";

export interface DataTableSortEvent {
  sortField: string;
  sortOrder: 1 | -1 | 0;
}

export interface DataTablePageEvent {
  first: number;
  rows: number;
  page: number;
}

export interface DataTableProps<TData = Record<string, unknown>> extends BaseDataTableProps<TData> {
  loading?: boolean;
  rowClass?: ((data: TData, index: number) => string | undefined) | string;
  onRowClick?: (data: TData) => void;
  sortField?: string;
  sortOrder?: 1 | -1 | 0;
  onSort?: (e: DataTableSortEvent) => void;
  onPageChange?: (e: DataTablePageEvent) => void;
  empty?: React.ReactNode | (() => React.ReactNode);
  className?: string;
  children?: React.ReactNode;
}

/**
 * Resolves a dotted path (e.g. "meta.region" or "user.address.city") from an object.
 */
function getNestedValue(obj: unknown, path?: string): unknown {
  if (!path || obj == null) return undefined;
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

export const DataTable = <TData = Record<string, unknown>,>({
  value = [],
  paginator = false,
  rows = 10,
  totalRecords,
  first: controlledFirst,
  stripedRows = false,
  tableStyle,
  loading = false,
  rowClass,
  onRowClick,
  sortField: controlledSortField,
  sortOrder: controlledSortOrder,
  onSort,
  onPageChange,
  empty,
  className = "",
  children,
}: DataTableProps<TData>) => {
  const [internalFirst, setInternalFirst] = useState(controlledFirst ?? 0);
  const [internalSortField, setInternalSortField] = useState<string | null>(null);
  const [internalSortOrder, setInternalSortOrder] = useState<1 | -1 | 0>(0);
  const [openFilterIndex, setOpenFilterIndex] = useState<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Sync controlled first
  useEffect(() => {
    if (controlledFirst !== undefined) {
      setInternalFirst(controlledFirst);
    }
  }, [controlledFirst]);

  const currentFirst = controlledFirst !== undefined ? controlledFirst : internalFirst;
  const activeSortField = controlledSortField !== undefined ? controlledSortField : internalSortField;
  const activeSortOrder = controlledSortOrder !== undefined ? controlledSortOrder : internalSortOrder;

  // Extract Column children
  const columns: ColumnProps<TData>[] = [];
  React.Children.forEach(children, (child) => {
    if (React.isValidElement(child) && child.props) {
      columns.push(child.props as ColumnProps<TData>);
    }
  });

  // Handle outside click & Escape dismissal for filter popover
  useEffect(() => {
    if (openFilterIndex === null) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpenFilterIndex(null);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenFilterIndex(null);
      }
    };

    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openFilterIndex]);

  // Toggle sort order: 0 -> 1 -> -1 -> 0
  const handleSort = (field?: string) => {
    if (!field) return;

    let nextOrder: 1 | -1 | 0 = 1;
    let nextField: string | null = field;

    if (activeSortField === field) {
      if (activeSortOrder === 1) {
        nextOrder = -1;
      } else if (activeSortOrder === -1) {
        nextOrder = 0;
        nextField = null;
      } else {
        nextOrder = 1;
      }
    }

    if (controlledSortField === undefined) {
      setInternalSortField(nextField);
      setInternalSortOrder(nextOrder);
    }

    onSort?.({ sortField: nextField ?? "", sortOrder: nextOrder });
  };

  // Sort data
  const sortedData = useMemo(() => {
    if (!activeSortField || activeSortOrder === 0) {
      return value;
    }

    return [...value].sort((a, b) => {
      const valA = getNestedValue(a, activeSortField);
      const valB = getNestedValue(b, activeSortField);

      if (valA == null && valB == null) return 0;
      if (valA == null) return 1 * activeSortOrder;
      if (valB == null) return -1 * activeSortOrder;

      if (typeof valA === "string" && typeof valB === "string") {
        return valA.localeCompare(valB) * activeSortOrder;
      }

      if (valA < valB) return -1 * activeSortOrder;
      if (valA > valB) return 1 * activeSortOrder;
      return 0;
    });
  }, [value, activeSortField, activeSortOrder]);

  // Paginate data
  const displayData = paginator ? sortedData.slice(currentFirst, currentFirst + rows) : sortedData;

  const renderEmptyContent = () => {
    if (loading) return null;
    if (empty) {
      return typeof empty === "function" ? empty() : empty;
    }
    return "No records found";
  };

  return (
    <div
      ref={wrapRef}
      className={`hf-data-table-wrap ${loading ? "hf-data-table-wrap--loading" : ""} ${className}`.trim()}
      aria-busy={loading ? "true" : undefined}
    >
      <table
        className={`hf-data-table ${stripedRows ? "hf-data-table--striped" : ""}`}
        style={typeof tableStyle === "object" ? (tableStyle as React.CSSProperties) : undefined}
      >
        {columns.length > 0 && (
          <thead>
            <tr>
              {columns.map((col, idx) => {
                const title = col.header ?? col.field ?? `Column ${idx + 1}`;
                const filterSlot = col.filter;
                const filterEnabled = Boolean(
                  filterSlot && col.showFilterMenu !== false && String(col.showFilterMenu) !== "false",
                );
                const isSortable = Boolean(col.sortable);
                const isCurrentSorted = col.field && activeSortField === col.field;
                const isOpen = openFilterIndex === idx;

                const sortIcon = isCurrentSorted ? (
                  <HfIcon
                    name={activeSortOrder === 1 ? "chevronUp" : "chevronDown"}
                    size={14}
                    className="hf-data-table__sort-icon"
                  />
                ) : null;

                if (filterEnabled) {
                  return (
                    <th
                      key={col.field ?? idx}
                      style={col.style}
                      className={`hf-data-table__th--filterable ${isSortable ? "hf-data-table__th--sortable" : ""}`.trim()}
                    >
                      <div className="hf-data-table__th-inner">
                        <span
                          style={isSortable ? { cursor: "pointer" } : undefined}
                          onClick={isSortable ? () => handleSort(col.field) : undefined}
                        >
                          {title}
                          {sortIcon}
                        </span>
                        <button
                          type="button"
                          className={`hf-data-table__filter-trigger ${isOpen ? "hf-data-table__filter-trigger--active" : ""}`}
                          aria-expanded={isOpen}
                          aria-label={`Filter ${typeof title === "string" ? title : col.field ?? idx}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenFilterIndex(isOpen ? null : idx);
                          }}
                        >
                          <HfIcon name="slidersHorizontal" size={14} />
                        </button>
                      </div>
                      {isOpen && (
                        <div
                          className="hf-data-table__filter-popover"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {typeof filterSlot === "function"
                            ? filterSlot({
                                filterCallback: () => {},
                                closeMenu: () => setOpenFilterIndex(null),
                              })
                            : filterSlot}
                        </div>
                      )}
                    </th>
                  );
                }

                return (
                  <th
                    key={col.field ?? idx}
                    style={col.style}
                    className={isSortable ? "hf-data-table__th--sortable" : undefined}
                    onClick={isSortable ? () => handleSort(col.field) : undefined}
                  >
                    {isSortable ? (
                      <div className="hf-data-table__th-inner">
                        <span>{title}</span>
                        {sortIcon}
                      </div>
                    ) : (
                      title
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
        )}
        <tbody>
          {displayData.length === 0 ? (
            <tr className="hf-data-table__empty-row">
              <td colSpan={columns.length || 1}>{renderEmptyContent()}</td>
            </tr>
          ) : (
            displayData.map((row, rIdx) => {
              const rowKey = ((row as Record<string, React.Key>).id ?? rIdx) as React.Key;
              const evaluatedRowClass =
                typeof rowClass === "function"
                  ? rowClass(row, rIdx)
                  : typeof rowClass === "string"
                    ? rowClass
                    : undefined;

              return (
                <tr
                  key={rowKey}
                  className={evaluatedRowClass}
                  onClick={() => onRowClick?.(row)}
                >
                  {columns.map((col, cIdx) => {
                    let cellContent: React.ReactNode = null;
                    if (col.body) {
                      cellContent =
                        typeof col.body === "function"
                          ? (col.body as (data: TData, ctx?: unknown) => React.ReactNode)(row, {
                              field: col.field,
                              rowIndex: rIdx,
                            })
                          : col.body;
                    } else if (col.field) {
                      const val = getNestedValue(row, col.field);
                      cellContent = val != null ? (val as React.ReactNode) : null;
                    }

                    return (
                      <td key={col.field ?? cIdx} style={col.style}>
                        {cellContent}
                      </td>
                    );
                  })}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
      {paginator && (
        <Paginator
          first={currentFirst}
          rows={rows}
          totalRecords={totalRecords ?? value.length}
          onPageChange={(e) => {
            if (controlledFirst === undefined) {
              setInternalFirst(e.first);
            }
            onPageChange?.(e);
          }}
        />
      )}
    </div>
  );
};

export default DataTable;
