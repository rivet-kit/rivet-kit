import {
  formatCellValue,
  getNestedFieldValue,
  sortTableRows,
  type BaseDataTableProps,
} from "@rivet-kit/core";
import type { JSX } from "solid-js";
import { For, Show, createMemo, createSignal } from "solid-js";
import type { ColumnProps } from "./Column";
import { HfIcon } from "./HfIcon";
import { Paginator } from "./Paginator";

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
  columns?: ColumnProps<TData>[];
  loading?: boolean;
  emptyMessage?: string;
  rowClass?: ((data: TData, index: number) => string | undefined) | string;
  onRowClick?: (data: TData) => void;
  sortField?: string;
  sortOrder?: 1 | -1 | 0;
  onSort?: (e: DataTableSortEvent) => void;
  onPageChange?: (e: DataTablePageEvent) => void;
  empty?: JSX.Element;
  id?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

/**
 * Sortable, paginated data table supporting nested fields, striped rows, row click handlers, and custom cells.
 */
export function DataTable<TData = Record<string, unknown>>(
  props: DataTableProps<TData>,
): JSX.Element {
  const [internalFirst, setInternalFirst] = createSignal(props.first ?? 0);
  const [internalSortField, setInternalSortField] = createSignal<string | null>(null);
  const [internalSortOrder, setInternalSortOrder] = createSignal<1 | -1 | 0>(0);

  const currentFirst = () => (props.first !== undefined ? props.first : internalFirst());
  const activeSortField = () =>
    props.sortField !== undefined ? props.sortField : internalSortField();
  const activeSortOrder = () =>
    props.sortOrder !== undefined ? props.sortOrder : internalSortOrder();

  const columns = (): ColumnProps<TData>[] => {
    if (props.columns && props.columns.length > 0) return props.columns;
    const rows = props.value || [];
    if (rows.length > 0 && typeof rows[0] === "object" && rows[0] !== null) {
      return Object.keys(rows[0] as Record<string, unknown>).map((key) => ({
        field: key,
        header: key,
      }));
    }
    return [];
  };

  const handleSort = (colKey?: string) => {
    if (!colKey) return;
    let nextOrder: 1 | -1 | 0 = 1;
    let nextField: string | null = colKey;

    if (activeSortField() === colKey) {
      if (activeSortOrder() === 1) {
        nextOrder = -1;
      } else if (activeSortOrder() === -1) {
        nextOrder = 0;
        nextField = null;
      } else {
        nextOrder = 1;
      }
    }

    if (props.sortField === undefined) {
      setInternalSortField(nextField);
      setInternalSortOrder(nextOrder);
    }
    props.onSort?.({ sortField: nextField ?? "", sortOrder: nextOrder });

    if (props.paginator) {
      if (props.first === undefined) {
        setInternalFirst(0);
      }
      props.onPageChange?.({ first: 0, rows: props.rows ?? 10, page: 0 });
    }
  };

  const sortedData = createMemo(() => {
    const data = props.value || [];
    const field = activeSortField();
    const order = activeSortOrder();
    if (!field || order === 0) return data;

    const activeCol = columns().find(
      (c, idx) => (c.field ?? c.sortField ?? `col-${idx}`) === field || c.sortField === field,
    );
    return sortTableRows(data, {
      sortField: activeCol?.sortField ?? activeCol?.field ?? field,
      sortOrder: order,
      sortFunction: activeCol?.sortFunction,
      sortValue: activeCol?.sortValue,
    });
  });

  const displayData = createMemo(() => {
    const rows = props.rows ?? 10;
    return props.paginator
      ? sortedData().slice(currentFirst(), currentFirst() + rows)
      : sortedData();
  });

  return (
    <div
      id={props.id}
      class={`hf-data-table-wrap rk-data-table-wrap ${props.loading ? "hf-data-table-wrap--loading" : ""} ${props.className || props.class || ""}`.trim()}
      aria-busy={props.loading ? "true" : undefined}
    >
      <table
        class={`hf-data-table rk-data-table ${props.stripedRows ? "hf-data-table--striped" : ""}`.trim()}
      >
        <Show when={columns().length > 0}>
          <thead>
            <tr>
              <For each={columns()}>
                {(col, idx) => {
                  const title = () => col.header ?? col.field ?? `Column ${idx() + 1}`;
                  const isSortable = () => Boolean(col.sortable);
                  const colSortKey = () => col.field ?? col.sortField ?? `col-${idx()}`;
                  const isCurrentSorted = () =>
                    Boolean(
                      activeSortField() &&
                      activeSortOrder() !== 0 &&
                      (activeSortField() === colSortKey() || activeSortField() === col.sortField),
                    );
                  const ariaSort = () =>
                    isSortable()
                      ? isCurrentSorted()
                        ? activeSortOrder() === 1
                          ? "ascending"
                          : "descending"
                        : "none"
                      : undefined;
                  return (
                    <th
                      class={isSortable() ? "hf-data-table__th--sortable" : undefined}
                      aria-sort={ariaSort()}
                    >
                      <Show when={isSortable()} fallback={title()}>
                        <div class="hf-data-table__th-inner">
                          <button
                            type="button"
                            class="hf-data-table__sort-btn rk-data-table__sort-btn"
                            onClick={() => handleSort(colSortKey())}
                          >
                            <span>{title()}</span>
                            <Show when={isCurrentSorted()}>
                              <HfIcon
                                name={activeSortOrder() === 1 ? "chevronUp" : "chevronDown"}
                                size={14}
                                className="hf-data-table__sort-icon hf-data-table__sort-icon--active"
                              />
                            </Show>
                          </button>
                        </div>
                      </Show>
                    </th>
                  );
                }}
              </For>
            </tr>
          </thead>
        </Show>
        <tbody>
          <Show
            when={displayData().length > 0}
            fallback={
              <tr class="hf-data-table__empty-row">
                <td colSpan={columns().length || 1}>
                  {props.empty ?? props.emptyMessage ?? "No records found"}
                </td>
              </tr>
            }
          >
            <For each={displayData()}>
              {(row, rIdx) => (
                <tr
                  class={
                    typeof props.rowClass === "function"
                      ? props.rowClass(row, rIdx())
                      : props.rowClass
                  }
                  onClick={() => props.onRowClick?.(row)}
                >
                  <For each={columns()}>
                    {(col) => {
                      const renderCell = () => {
                        if (col.body) {
                          return typeof col.body === "function"
                            ? col.body(row, { field: col.field, rowIndex: rIdx() })
                            : col.body;
                        }
                        if (col.field) {
                          return formatCellValue(getNestedFieldValue(row, col.field));
                        }
                        return null;
                      };
                      return <td>{renderCell()}</td>;
                    }}
                  </For>
                </tr>
              )}
            </For>
          </Show>
        </tbody>
      </table>
      <Show when={props.paginator}>
        <Paginator
          first={currentFirst()}
          rows={props.rows ?? 10}
          totalRecords={props.totalRecords ?? (props.value || []).length}
          onPageChange={(e) => {
            if (props.first === undefined) {
              setInternalFirst(e.first);
            }
            props.onPageChange?.(e);
          }}
        />
      </Show>
    </div>
  );
}

export const RkDataTable = DataTable;
export default DataTable;
