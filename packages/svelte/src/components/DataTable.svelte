<script lang="ts">
  /**
   * Sortable, paginated data table supporting nested fields, striped rows, hover states, and custom cells.
   */
  import {
    formatCellValue,
    getNestedFieldValue,
    sortTableRows,
    type BaseColumnProps,
    type BaseDataTableProps,
  } from "@rivet-kit/core";
  import type { Snippet } from "svelte";
  import HfIcon from "./HfIcon.svelte";
  import Paginator from "./Paginator.svelte";

  interface Props extends BaseDataTableProps<Record<string, unknown>> {
    columns?: BaseColumnProps[];
    loading?: boolean;
    emptyMessage?: string;
    sortField?: string;
    sortOrder?: 1 | -1 | 0;
    onsort?: (e: { sortField: string; sortOrder: 1 | -1 | 0 }) => void;
    onpagechange?: (e: { first: number; rows: number; page: number }) => void;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    value = [],
    columns = [],
    paginator = false,
    rows = 10,
    totalRecords,
    first = $bindable(0),
    stripedRows = false,
    loading = false,
    emptyMessage = "No records found",
    sortField = $bindable(""),
    sortOrder = $bindable<1 | -1 | 0>(0),
    onsort,
    onpagechange,
    class: className = "",
    children,
    ...restProps
  }: Props = $props();

  const resolvedColumns = $derived.by((): BaseColumnProps[] => {
    if (columns && columns.length > 0) return columns;
    if (value.length > 0 && typeof value[0] === "object" && value[0] !== null) {
      return Object.keys(value[0]).map((k) => ({ field: k, header: k }));
    }
    return [];
  });

  function handleSort(colKey?: string) {
    if (!colKey) return;
    let nextOrder: 1 | -1 | 0 = 1;
    let nextField = colKey;
    if (sortField === colKey) {
      if (sortOrder === 1) nextOrder = -1;
      else if (sortOrder === -1) {
        nextOrder = 0;
        nextField = "";
      } else nextOrder = 1;
    }
    sortField = nextField;
    sortOrder = nextOrder;
    onsort?.({ sortField: nextField, sortOrder: nextOrder });
    if (paginator) {
      first = 0;
      onpagechange?.({ first: 0, rows, page: 0 });
    }
  }

  const sortedData = $derived.by(() => {
    if (!sortField || sortOrder === 0) return value;
    const activeCol = resolvedColumns.find(
      (c, idx) => (c.field ?? c.sortField ?? `col-${idx}`) === sortField || c.sortField === sortField,
    );
    return sortTableRows(value, {
      sortField: activeCol?.sortField ?? activeCol?.field ?? sortField,
      sortOrder,
      sortFunction: activeCol?.sortFunction,
      sortValue: activeCol?.sortValue,
    });
  });

  const displayData = $derived(paginator ? sortedData.slice(first, first + rows) : sortedData);
</script>

<div
  class={`hf-data-table-wrap rk-data-table-wrap ${loading ? "hf-data-table-wrap--loading" : ""} ${className}`.trim()}
  aria-busy={loading ? "true" : undefined}
  {...restProps}
>
  <table class={`hf-data-table rk-data-table ${stripedRows ? "hf-data-table--striped" : ""}`.trim()}>
    {#if resolvedColumns.length > 0}
      <thead>
        <tr>
          {#each resolvedColumns as col, idx (col.field ?? idx)}
            {@const title = col.header ?? col.field ?? `Column ${idx + 1}`}
            {@const isSortable = Boolean(col.sortable)}
            {@const colSortKey = col.field ?? col.sortField ?? `col-${idx}`}
            {@const isCurrentSorted = Boolean(sortField && sortOrder !== 0 && (sortField === colSortKey || sortField === col.sortField))}
            {@const ariaSort = isSortable
              ? isCurrentSorted
                ? sortOrder === 1
                  ? "ascending"
                  : "descending"
                : "none"
              : undefined}
            <th
              class={isSortable ? "hf-data-table__th--sortable" : undefined}
              aria-sort={ariaSort}
            >
              {#if isSortable}
                <div class="hf-data-table__th-inner">
                  <button
                    type="button"
                    class="hf-data-table__sort-btn rk-data-table__sort-btn"
                    onclick={() => handleSort(colSortKey)}
                  >
                    <span>{title}</span>
                    {#if isCurrentSorted}
                      <HfIcon
                        name={sortOrder === 1 ? "chevronUp" : "chevronDown"}
                        size={14}
                        class="hf-data-table__sort-icon hf-data-table__sort-icon--active"
                      />
                    {/if}
                  </button>
                </div>
              {:else}
                {title}
              {/if}
            </th>
          {/each}
        </tr>
      </thead>
    {/if}
    <tbody>
      {#if displayData.length === 0}
        <tr class="hf-data-table__empty-row">
          <td colspan={resolvedColumns.length || 1}>{emptyMessage}</td>
        </tr>
      {:else}
        {#each displayData as row, rIdx (rIdx)}
          <tr>
            {#each resolvedColumns as col, cIdx (col.field ?? cIdx)}
              <td>{col.field ? formatCellValue(getNestedFieldValue(row, col.field)) : ""}</td>
            {/each}
          </tr>
        {/each}
      {/if}
    </tbody>
  </table>
  {#if children}
    {@render children()}
  {/if}
  {#if paginator}
    <Paginator
      {first}
      {rows}
      totalRecords={totalRecords ?? value.length}
      onpagechange={(e) => {
        first = e.first;
        onpagechange?.(e);
      }}
    />
  {/if}
</div>
