import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  applyFloatingPosition,
  formatCellValue,
  getNestedFieldValue,
  initFocus,
  restoreFocus,
  sortTableRows,
  type BaseDataTableProps,
} from "@rivet-kit/core";
import { Paginator } from "./Paginator";
import type { ColumnProps } from "./Column";
import { DataTableHeader } from "./datatable/DataTableHeader";

export { Column, type ColumnProps } from "./Column";
export { DataView, type DataViewProps } from "./DataView";

/** Payload emitted when a `DataTable` column sort state changes. */
export interface DataTableSortEvent {
  sortField: string;
  sortOrder: 1 | -1 | 0;
}

/** Payload emitted when a `DataTable` paginator page changes. */
export interface DataTablePageEvent {
  first: number;
  rows: number;
  page: number;
}

/** Props for the React `DataTable` component. */
export interface DataTableProps<TData = Record<string, unknown>> extends BaseDataTableProps<TData> {
  /** Displays busy state (`aria-busy="true"`) while rows are loading. */
  loading?: boolean;
  /** Row class string or predicate function invoked per row. */
  rowClass?: ((data: TData, index: number) => string | undefined) | string;
  /** Callback invoked when a table row is clicked. */
  onRowClick?: (data: TData) => void;
  /** Controlled sort field key. */
  sortField?: string;
  /** Controlled sort order (`1` ascending, `-1` descending, `0` unsorted). */
  sortOrder?: 1 | -1 | 0;
  /** Callback emitted when a sortable column header is activated. */
  onSort?: (e: DataTableSortEvent) => void;
  /** Callback emitted when pagination state changes (including page reset on sort). */
  onPageChange?: (e: DataTablePageEvent) => void;
  /** Callback emitted when a column filter callback is invoked. */
  onFilter?: (e: { field: string; value: unknown }) => void;
  /** Custom empty-state node or render function when zero rows are shown. */
  empty?: React.ReactNode | (() => React.ReactNode);
  /** Portals column filter popovers into `document.body` to prevent clipping. @default true */
  teleport?: boolean;
  /** Additional CSS class names applied to the outer table wrapper. */
  className?: string;
  /** `<Column />` definitions passed as children. */
  children?: React.ReactNode;
}

/**
 * Accessible enterprise `DataTable` supporting non-mutating sorting, custom sort
 * comparators/keys, body-portalled column filter popovers, and pagination.
 */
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
  onFilter,
  empty,
  teleport = true,
  className = "",
  children,
}: DataTableProps<TData>) => {
  const [internalFirst, setInternalFirst] = useState(controlledFirst ?? 0);
  const [internalSortField, setInternalSortField] = useState<string | null>(null);
  const [internalSortOrder, setInternalSortOrder] = useState<1 | -1 | 0>(0);
  const [openFilterIndex, setOpenFilterIndex] = useState<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (controlledFirst !== undefined) {
      setInternalFirst(controlledFirst);
    }
  }, [controlledFirst]);

  const currentFirst = controlledFirst !== undefined ? controlledFirst : internalFirst;
  const activeSortField =
    controlledSortField !== undefined ? controlledSortField : internalSortField;
  const activeSortOrder =
    controlledSortOrder !== undefined ? controlledSortOrder : internalSortOrder;

  const columns = useMemo(() => {
    const cols: ColumnProps<TData>[] = [];
    React.Children.forEach(children, (child) => {
      if (React.isValidElement(child) && child.props) {
        cols.push(child.props as ColumnProps<TData>);
      }
    });
    return cols;
  }, [children]);

  const repositionPopover = useCallback(() => {
    if (!teleport || openFilterIndex === null) return;
    const triggerEl = triggerRefs.current.get(openFilterIndex);
    if (triggerEl && popoverRef.current) {
      applyFloatingPosition(triggerEl, popoverRef.current, { align: "end", offset: 6 });
    }
  }, [teleport, openFilterIndex]);

  const closeFilter = useCallback((restoreTrigger = false) => {
    setOpenFilterIndex(null);
    if (restoreTrigger && lastTriggerRef.current) {
      restoreFocus(lastTriggerRef.current);
      lastTriggerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (openFilterIndex === null) return;

    lastTriggerRef.current = triggerRefs.current.get(openFilterIndex) ?? null;
    repositionPopover();
    if (popoverRef.current) {
      initFocus(popoverRef.current);
    }

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (wrapRef.current?.contains(target)) return;
      if (popoverRef.current?.contains(target)) return;
      if (
        target instanceof Element &&
        target.closest(".hf-multiselect__panel, .rk-multiselect__panel")
      ) {
        return;
      }
      closeFilter(true);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) {
        closeFilter(true);
      }
    };

    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    if (teleport && typeof window !== "undefined") {
      window.addEventListener("scroll", repositionPopover, true);
      window.addEventListener("resize", repositionPopover);
    }
    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
      if (teleport && typeof window !== "undefined") {
        window.removeEventListener("scroll", repositionPopover, true);
        window.removeEventListener("resize", repositionPopover);
      }
    };
  }, [openFilterIndex, teleport, repositionPopover, closeFilter]);

  const handleSort = (colKey?: string) => {
    if (!colKey) return;

    let nextOrder: 1 | -1 | 0 = 1;
    let nextField: string | null = colKey;

    if (activeSortField === colKey) {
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

    if (paginator) {
      if (controlledFirst === undefined) {
        setInternalFirst(0);
      }
      onPageChange?.({ first: 0, rows, page: 0 });
    }
  };

  const sortedData = useMemo(() => {
    if (!activeSortField || activeSortOrder === 0) {
      return value;
    }
    const activeCol = columns.find(
      (c, idx) =>
        (c.field ?? c.sortField ?? `col-${idx}`) === activeSortField ||
        c.sortField === activeSortField,
    );
    return sortTableRows(value, {
      sortField: activeCol?.sortField ?? activeCol?.field ?? activeSortField,
      sortOrder: activeSortOrder,
      sortFunction: activeCol?.sortFunction,
      sortValue: activeCol?.sortValue,
    });
  }, [value, activeSortField, activeSortOrder, columns]);

  const displayData = paginator ? sortedData.slice(currentFirst, currentFirst + rows) : sortedData;

  const renderEmptyContent = () => {
    if (loading) return null;
    if (empty) {
      return typeof empty === "function" ? empty() : empty;
    }
    return "No records found";
  };

  const openFilterColumn = openFilterIndex !== null ? columns[openFilterIndex] : null;
  const filterPopoverEl =
    openFilterColumn && openFilterColumn.filter ? (
      <div
        ref={popoverRef}
        className={`hf-data-table__filter-popover rk-data-table__filter-popover ${teleport ? "hf-data-table__filter-popover--portal rk-data-table__filter-popover--portal" : ""}`.trim()}
        onClick={(e) => e.stopPropagation()}
      >
        {typeof openFilterColumn.filter === "function"
          ? openFilterColumn.filter({
              filterCallback: (val) =>
                onFilter?.({ field: openFilterColumn.field ?? "", value: val }),
              closeMenu: () => closeFilter(true),
            })
          : openFilterColumn.filter}
      </div>
    ) : null;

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
          <DataTableHeader
            columns={columns}
            activeSortField={activeSortField}
            activeSortOrder={activeSortOrder}
            openFilterIndex={openFilterIndex}
            teleport={teleport}
            filterPopoverEl={filterPopoverEl}
            triggerRefs={triggerRefs}
            onSort={handleSort}
            onToggleFilter={(idx, isOpen) => {
              if (isOpen) closeFilter(true);
              else setOpenFilterIndex(idx);
            }}
          />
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
                <tr key={rowKey} className={evaluatedRowClass} onClick={() => onRowClick?.(row)}>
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
                      const val = getNestedFieldValue(row, col.field);
                      cellContent = formatCellValue(val);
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
      {teleport && filterPopoverEl && typeof document !== "undefined"
        ? createPortal(filterPopoverEl, document.body)
        : null}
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
