<script lang="ts">
import { defineComponent, Fragment, h, ref, watch, type VNode } from "vue";
import type { BaseDataTableProps } from "@rivet-kit/core";
import { useFilter } from "../composables/useFilter";
import { useSort } from "../composables/useSort";
import HfIcon from "./HfIcon.vue";
import Paginator from "./Paginator.vue";

export interface DataTableProps<TData = Record<string, unknown>> extends BaseDataTableProps<TData> {
  loading?: boolean;
  rowClass?: (data: Record<string, unknown>, index: number) => string | undefined;
}

interface ColumnVNode {
  props?: {
    field?: string;
    header?: string;
    sortable?: boolean | string;
    style?: unknown;
    showFilterMenu?: boolean | string;
  } | null;
  children?: {
    body?: (scope: { data: unknown; index: number; column: unknown }) => unknown;
    filter?: () => unknown;
  } | null;
}

export default defineComponent({
  name: "HfDataTable",
  props: {
    value: { type: Array as () => unknown[] | readonly unknown[], default: () => [] },
    loading: { type: Boolean, default: false },
    stripedRows: { type: Boolean, default: false },
    rowClass: { type: Function, default: undefined },
    paginator: { type: Boolean, default: false },
    rows: { type: Number, default: 10 },
    first: { type: Number, default: 0 },
    totalRecords: { type: Number, default: undefined },
    tableStyle: { type: [Object, String], default: undefined },
  },
  emits: ["row-click", "page", "update:first", "sort"],
  setup(props, { emit, slots }) {
    const rawRows = (): Record<string, unknown>[] => (props.value ?? []) as Record<string, unknown>[];

    const flatten = (nodes: unknown[]): VNode[] =>
      nodes.flatMap((node) => {
        if (Array.isArray(node)) return flatten(node);
        const vnode = node as VNode | null;
        if (vnode?.type === Fragment && Array.isArray(vnode.children))
          return flatten(vnode.children);
        return vnode && typeof vnode.type !== "symbol" ? [vnode] : [];
      });
    const columns = (): VNode[] => flatten(slots.default?.() ?? []);

    const { openFilterIndex, toggleFilter, bindDocumentListeners } = useFilter();
    const { sortField, sortOrder, toggleSort, sortData } = useSort();

    const internalFirst = ref(props.first);
    watch(
      () => props.first,
      (val) => {
        internalFirst.value = val;
      },
    );

    const wrapRef = ref<HTMLElement | null>(null);
    bindDocumentListeners(wrapRef);

    const handleSort = (field?: string) => {
      if (!field) return;
      toggleSort(field);
      emit("sort", { sortField: sortField.value, sortOrder: sortOrder.value });
    };

    const cellText = (column: VNode, row: Record<string, unknown>, index: number) => {
      const col = column as ColumnVNode;
      const bodySlot = col.children?.body;
      if (typeof bodySlot === "function") {
        return bodySlot({ data: row, index, column: col.props ?? {} });
      }

      const field = col.props?.field;
      if (!field) {
        return "";
      }

      const path = String(field).split(".");
      let value: unknown = row;
      for (const part of path) {
        if (value && typeof value === "object" && part in (value as Record<string, unknown>)) {
          value = (value as Record<string, unknown>)[part];
        } else {
          value = undefined;
          break;
        }
      }

      return value ?? "";
    };

    const headerCells = () =>
      columns().map((column, index) => {
        const col = column as ColumnVNode;
        const title = col.props?.header ?? col.props?.field ?? `Column ${index + 1}`;
        const filterSlot = col.children?.filter;
        const filterEnabled =
          filterSlot &&
          col.props?.showFilterMenu !== false &&
          col.props?.showFilterMenu !== "false";

        const isSortable =
          col.props?.sortable === true ||
          col.props?.sortable === "" ||
          col.props?.sortable === "true";
        const isCurrentSorted = col.props?.field && sortField.value === col.props.field;

        const sortIcon = isCurrentSorted
          ? h(HfIcon, {
              name: sortOrder.value === 1 ? "chevronUp" : "chevronDown",
              size: 14,
              class: "hf-data-table__sort-icon",
            })
          : null;

        if (!filterEnabled) {
          if (isSortable) {
            return h(
              "th",
              {
                key: `header-${index}`,
                style: col.props?.style,
                class: "hf-data-table__th--sortable",
                onClick: () => handleSort(col.props?.field),
              },
              [
                h("div", { class: "hf-data-table__th-inner" }, [
                  h("span", title),
                  sortIcon,
                ]),
              ],
            );
          }
          return h("th", { key: `header-${index}`, style: col.props?.style }, title);
        }

        const isOpen = openFilterIndex.value === index;
        return h(
          "th",
          {
            key: `header-${index}`,
            style: col.props?.style,
            class: [
              "hf-data-table__th--filterable",
              { "hf-data-table__th--sortable": isSortable },
            ],
          },
          [
            h("div", { class: "hf-data-table__th-inner" }, [
              h(
                "span",
                {
                  style: isSortable ? { cursor: "pointer" } : undefined,
                  onClick: isSortable ? () => handleSort(col.props?.field) : undefined,
                },
                [h("span", title), sortIcon],
              ),
              h(
                "button",
                {
                  type: "button",
                  class: [
                    "hf-data-table__filter-trigger",
                    { "hf-data-table__filter-trigger--active": isOpen },
                  ],
                  "aria-expanded": isOpen,
                  "aria-label": `Filter ${title}`,
                  onClick: (event: MouseEvent) => {
                    event.stopPropagation();
                    toggleFilter(index);
                  },
                },
                [h(HfIcon, { name: "slidersHorizontal", size: 14 })],
              ),
            ]),
            isOpen
              ? h(
                  "div",
                  {
                    class: "hf-data-table__filter-popover",
                    onClick: (e: MouseEvent) => e.stopPropagation(),
                  },
                  [filterSlot?.() as VNode],
                )
              : null,
          ],
        );
      });

    const displayRows = () => {
      const sorted = sortData(rawRows());
      if (!props.paginator) return sorted;
      return sorted.slice(internalFirst.value, internalFirst.value + props.rows);
    };

    const bodyRows = () =>
      displayRows().map((row, rowIndex) => {
        const typedRow = row as Record<string, unknown>;
        const rowClass = props.rowClass ? props.rowClass(typedRow, rowIndex) : undefined;
        return h(
          "tr",
          {
            key: `row-${rowIndex}`,
            class: rowClass ?? undefined,
            onClick: () => emit("row-click", typedRow),
          },
          columns().map((column, columnIndex) => {
            const bodyValue = cellText(column, typedRow, rowIndex);
            const cellChildren = Array.isArray(bodyValue) ? bodyValue : [bodyValue];
            return h(
              "td",
              {
                key: `cell-${rowIndex}-${columnIndex}`,
                style: (column as ColumnVNode).props?.style,
              },
              cellChildren,
            );
          }),
        );
      });

    return () =>
      h(
        "div",
        {
          class: ["hf-data-table-wrap", { "hf-data-table-wrap--loading": props.loading }],
          ref: wrapRef,
          "aria-busy": props.loading || undefined,
        },
        [
          h(
            "table",
            {
              class: ["hf-data-table", { "hf-data-table--striped": props.stripedRows }],
              style: props.tableStyle,
            },
            [
              columns().length ? h("thead", [h("tr", headerCells())]) : null,
              h(
                "tbody",
                rawRows().length > 0
                  ? bodyRows()
                  : [
                      h("tr", { class: "hf-data-table__empty-row" }, [
                        h(
                          "td",
                          { colspan: "100%" },
                          props.loading ? [] : (slots.empty?.() ?? "No data"),
                        ),
                      ]),
                    ],
              ),
            ],
          ),
          props.paginator
            ? h(Paginator, {
                first: internalFirst.value,
                rows: props.rows,
                totalRecords: props.totalRecords ?? rawRows().length,
                prevLabel: "‹",
                nextLabel: "›",
                label: "Pagination",
                onPage: (state: { page: number; first: number; rows: number; pageCount: number }) => {
                  internalFirst.value = state.first;
                  emit("page", state);
                  emit("update:first", state.first);
                },
              })
            : null,
        ],
      );
  },
});
</script>
