import React, { type MutableRefObject } from "react";
import { HfIcon } from "../HfIcon";
import type { ColumnProps } from "../Column";

/**
 * Internal props for the `DataTable` `<thead>` header row renderer.
 */
export interface DataTableHeaderProps<TData> {
  columns: ColumnProps<TData>[];
  activeSortField: string | null;
  activeSortOrder: 1 | -1 | 0;
  openFilterIndex: number | null;
  teleport: boolean;
  filterPopoverEl: React.ReactNode;
  triggerRefs: MutableRefObject<Map<number, HTMLButtonElement>>;
  onSort: (colKey?: string) => void;
  onToggleFilter: (idx: number, isOpen: boolean) => void;
}

/**
 * Renders the accessible `<thead>` row for `DataTable`, including keyboard-accessible
 * sort buttons (`aria-sort`) and column filter menu trigger buttons.
 */
export function DataTableHeader<TData>({
  columns,
  activeSortField,
  activeSortOrder,
  openFilterIndex,
  teleport,
  filterPopoverEl,
  triggerRefs,
  onSort,
  onToggleFilter,
}: DataTableHeaderProps<TData>) {
  return (
    <thead>
      <tr>
        {columns.map((col, idx) => {
          const title = col.header ?? col.field ?? `Column ${idx + 1}`;
          const filterSlot = col.filter;
          const filterEnabled = Boolean(
            filterSlot && col.showFilterMenu !== false && String(col.showFilterMenu) !== "false",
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
              onClick={() => onSort(colSortKey)}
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
                      onToggleFilter(idx, isOpen);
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
  );
}
