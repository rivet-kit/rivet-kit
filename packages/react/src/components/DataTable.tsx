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
  onFilter?: (e: { field: string; value: unknown }) => void;
  empty?: React.ReactNode | (() => React.ReactNode);
  teleport?: boolean;
  className?: string;
  children?: React.ReactNode;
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
          <thead>
            <tr>
              {columns.map((col, idx) => {
                const title = col.header ?? col.field ?? `Column ${idx + 1}`;
                const filterSlot = col.filter;
                const filterEnabled = Boolean(
                  filterSlot &&
                  col.showFilterMenu !== false &&
                  String(col.showFilterMenu) !== "false",
                );
                const isSortable = Boolean(col.sortable);
                const colSortKey = col.field ?? col.sortField ?? `col-${idx}`;
                const isCurrentSorted = Boolean(
                  activeSortField &&
                  activeSortOrder !== 0 &&
                  (activeSortField === colSortKey || activeSortField === col.sortField),
                );
                const ariaSort: "ascending" | "descending" | "none" | undefined = isSortable
                  ? isCurrentSorted
                    ? activeSortOrder === 1
                      ? "ascending"
                      : "descending"
                    : "none"
                  : undefined;
                const isOpen = openFilterIndex === idx;

                const sortIcon = isCurrentSorted ? (
                  <HfIcon
                    name={activeSortOrder === 1 ? "chevronUp" : "chevronDown"}
                    size={14}
                    className="hf-data-table__sort-icon hf-data-table__sort-icon--active"
                  />
                ) : null;

                const headerLabelNode = isSortable ? (
                  <button
                    type="button"
                    className="hf-data-table__sort-btn rk-data-table__sort-btn"
                    onClick={() => handleSort(colSortKey)}
                  >
                    <span>{title}</span>
                    {sortIcon}
                  </button>
                ) : (
                  <span>{title}</span>
                );

                if (filterEnabled) {
                  return (
                    <th
                      key={col.field ?? idx}
                      style={col.style}
                      aria-sort={ariaSort}
                      className={`hf-data-table__th--filterable ${isSortable ? "hf-data-table__th--sortable" : ""}`.trim()}
                    >
                      <div className="hf-data-table__th-inner">
                        {headerLabelNode}
                        <button
                          ref={(el) => {
                            if (el) triggerRefs.current.set(idx, el);
                            else triggerRefs.current.delete(idx);
                          }}
                          type="button"
                          className={`hf-data-table__filter-trigger ${isOpen ? "hf-data-table__filter-trigger--active" : ""}`}
                          aria-expanded={isOpen}
                          aria-label={`Filter ${typeof title === "string" ? title : (col.field ?? idx)}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (isOpen) {
                              closeFilter(true);
                            } else {
                              setOpenFilterIndex(idx);
                            }
                          }}
                        >
                          <HfIcon name="slidersHorizontal" size={14} />
                        </button>
                      </div>
                      {!teleport && isOpen && filterPopoverEl}
                    </th>
                  );
                }

                return (
                  <th
                    key={col.field ?? idx}
                    style={col.style}
                    aria-sort={ariaSort}
                    className={isSortable ? "hf-data-table__th--sortable" : undefined}
                  >
                    {isSortable ? (
                      <div className="hf-data-table__th-inner">{headerLabelNode}</div>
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
