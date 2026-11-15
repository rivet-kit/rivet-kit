<script lang="ts">
  import type { BaseColumnProps, BaseDataTableProps } from "@rivet-kit/core";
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

  const resolvedColumns = $derived.by((): BaseColumnProps[] => {
    if (columns && columns.length > 0) return columns;
    if (value.length > 0 && typeof value[0] === "object" && value[0] !== null) {
      return Object.keys(value[0]).map((k) => ({ field: k, header: k }));
    }
    return [];
  });

  function handleSort(field?: string) {
    if (!field) return;
    let nextOrder: 1 | -1 | 0 = 1;
    let nextField = field;
    if (sortField === field) {
      if (sortOrder === 1) nextOrder = -1;
      else if (sortOrder === -1) {
        nextOrder = 0;
        nextField = "";
      } else nextOrder = 1;
    }
    sortField = nextField;
    sortOrder = nextOrder;
    onsort?.({ sortField: nextField, sortOrder: nextOrder });
  }

  const sortedData = $derived.by(() => {
    if (!sortField || sortOrder === 0) return value;
    return [...value].sort((a, b) => {
      const valA = getNestedValue(a, sortField);
      const valB = getNestedValue(b, sortField);
      if (valA == null && valB == null) return 0;
      if (valA == null) return 1 * sortOrder;
      if (valB == null) return -1 * sortOrder;
      if (typeof valA === "string" && typeof valB === "string") {
        return valA.localeCompare(valB) * sortOrder;
      }
      if (valA < valB) return -1 * sortOrder;
      if (valA > valB) return 1 * sortOrder;
      return 0;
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
            {@const isCurrentSorted = Boolean(col.field && sortField === col.field)}
            <th
              class={isSortable ? "hf-data-table__th--sortable" : undefined}
              onclick={() => isSortable && handleSort(col.field)}
            >
              {#if isSortable}
                <div class="hf-data-table__th-inner">
                  <span>{title}</span>
                  {#if isCurrentSorted}
                    <HfIcon
                      name={sortOrder === 1 ? "chevronUp" : "chevronDown"}
                      size={14}
                      class="hf-data-table__sort-icon"
                    />
                  {/if}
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
              <td>{col.field ? String(getNestedValue(row, col.field) ?? "") : ""}</td>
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
