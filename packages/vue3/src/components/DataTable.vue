<script lang="ts">
import {
  defineComponent,
  Fragment,
  h,
  nextTick,
  onBeforeUnmount,
  ref,
  Teleport,
  watch,
  type VNode,
} from "vue";
import {
  applyFloatingPosition,
  formatCellValue,
  getNestedFieldValue,
  initFocus,
  restoreFocus,
  type BaseDataTableProps,
} from "@rivet-kit/core";
import { useFilter } from "../composables/useFilter";
import { usePagination } from "../composables/usePagination";
import { useSort, type SortOrder } from "../composables/useSort";
import HfIcon from "./HfIcon.vue";
import Paginator from "./Paginator.vue";

export interface DataTableProps<TData = Record<string, unknown>> extends BaseDataTableProps<TData> {
  loading?: boolean;
  rowClass?: (data: Record<string, unknown>, index: number) => string | undefined;
}

interface ColumnVNodeProps {
  field?: string;
  header?: string;
  sortable?: boolean | string;
  sortField?: string;
  "sort-field"?: string;
  sortFunction?: (a: Record<string, unknown>, b: Record<string, unknown>) => number;
  "sort-function"?: (a: Record<string, unknown>, b: Record<string, unknown>) => number;
  sortValue?: (row: Record<string, unknown>) => unknown;
  "sort-value"?: (row: Record<string, unknown>) => unknown;
  style?: unknown;
  showFilterMenu?: boolean | string;
  "show-filter-menu"?: boolean | string;
}

interface ColumnVNode {
  props?: ColumnVNodeProps | null;
  children?: {
    body?: (scope: { data: unknown; index: number; column: unknown }) => unknown;
    filter?: () => unknown;
  } | null;
}

function getColumnSortField(col: ColumnVNode): string | undefined {
  return col.props?.sortField ?? col.props?.["sort-field"] ?? col.props?.field;
}

function getColumnSortKey(col: ColumnVNode, index: number): string | undefined {
  return col.props?.field ?? getColumnSortField(col) ?? `col-${index}`;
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
    sortField: { type: String as () => string | null, default: undefined },
    sortOrder: { type: Number as () => SortOrder, default: undefined },
    teleport: { type: Boolean, default: true },
  },
  emits: ["row-click", "page", "update:first", "sort", "update:sortField", "update:sortOrder"],
  setup(props, { emit, slots }) {
    const rawRows = (): Record<string, unknown>[] =>
      (props.value ?? []) as Record<string, unknown>[];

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
    const { sortField, sortOrder, toggleSort, sortData } = useSort<Record<string, unknown>>(
      props.sortField ?? null,
      props.sortOrder ?? 0,
    );

    watch(
      () => props.sortField,
      (val) => {
        if (val !== undefined) {
          sortField.value = val;
        }
      },
    );
    watch(
      () => props.sortOrder,
      (val) => {
        if (val !== undefined) {
          sortOrder.value = val;
        }
      },
    );

    const {
      first: internalFirst,
      rows: pageRows,
      paginateData,
    } = usePagination<Record<string, unknown>>(props.first, props.rows);
    watch(
      () => props.first,
      (val) => {
        internalFirst.value = val;
      },
    );
    watch(
      () => props.rows,
      (val) => {
        pageRows.value = val;
      },
    );

    const wrapRef = ref<HTMLElement | null>(null);
    const popoverRef = ref<HTMLElement | null>(null);
    const triggerRefs = new Map<number, HTMLElement>();
    let lastTriggerEl: HTMLElement | null = null;

    const repositionPopover = () => {
      if (!props.teleport || openFilterIndex.value === null) return;
      const triggerEl = triggerRefs.get(openFilterIndex.value);
      if (triggerEl && popoverRef.value) {
        applyFloatingPosition(triggerEl, popoverRef.value, { align: "end", offset: 6 });
      }
    };

    const removeWindowListeners = () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("scroll", repositionPopover, true);
        window.removeEventListener("resize", repositionPopover);
      }
    };

    const restoreTriggerFocus = () => {
      if (lastTriggerEl) {
        restoreFocus(lastTriggerEl);
        lastTriggerEl = null;
      }
    };

    bindDocumentListeners(wrapRef, popoverRef, restoreTriggerFocus);

    watch(openFilterIndex, (idx) => {
      removeWindowListeners();
      if (idx !== null) {
        lastTriggerEl = triggerRefs.get(idx) ?? null;
        nextTick(() => {
          repositionPopover();
          if (popoverRef.value) {
            initFocus(popoverRef.value);
          }
          if (props.teleport && typeof window !== "undefined") {
            window.addEventListener("scroll", repositionPopover, true);
            window.addEventListener("resize", repositionPopover);
          }
        });
      }
    });

    onBeforeUnmount(() => {
      removeWindowListeners();
    });

    const handleSort = (colKey?: string) => {
      if (!colKey) return;
      toggleSort(colKey);
      emit("sort", { sortField: sortField.value, sortOrder: sortOrder.value });
      emit("update:sortField", sortField.value);
      emit("update:sortOrder", sortOrder.value);
      if (props.paginator) {
        internalFirst.value = 0;
        const total = props.totalRecords ?? rawRows().length;
        const pageCount = Math.max(1, Math.ceil(total / Math.max(1, props.rows)));
        emit("update:first", 0);
        emit("page", { page: 0, first: 0, rows: props.rows, pageCount });
      }
    };

    const renderCellChildren = (column: VNode, row: Record<string, unknown>, index: number) => {
      const col = column as ColumnVNode;
      const bodySlot = col.children?.body;
      if (typeof bodySlot === "function") {
        const slotOutput = bodySlot({ data: row, index, column: col.props ?? {} });
        return Array.isArray(slotOutput) ? [...slotOutput] : [slotOutput];
      }

      const field = col.props?.field;
      if (!field) {
        return [""];
      }

      return [formatCellValue(getNestedFieldValue(row, String(field)))];
    };

    const headerCells = (cols: VNode[]) =>
      cols.map((column, index) => {
        const col = column as ColumnVNode;
        const title = col.props?.header ?? col.props?.field ?? `Column ${index + 1}`;
        const filterSlot = col.children?.filter;
        const rawShowFilterMenu = col.props?.showFilterMenu ?? col.props?.["show-filter-menu"];
        const filterEnabled =
          filterSlot && rawShowFilterMenu !== false && rawShowFilterMenu !== "false";

        const isSortable =
          col.props?.sortable === true ||
          col.props?.sortable === "" ||
          col.props?.sortable === "true";
        const colSortKey = getColumnSortKey(col, index);
        const colSortField = getColumnSortField(col);
        const isCurrentSorted = Boolean(
          sortField.value &&
          sortOrder.value !== 0 &&
          (sortField.value === colSortKey || sortField.value === colSortField),
        );
        const ariaSort = isSortable
          ? isCurrentSorted
            ? sortOrder.value === 1
              ? "ascending"
              : "descending"
            : "none"
          : undefined;

        const sortIcon = isCurrentSorted
          ? h(HfIcon, {
              name: sortOrder.value === 1 ? "chevronUp" : "chevronDown",
              size: 14,
              class: "hf-data-table__sort-icon hf-data-table__sort-icon--active",
            })
          : null;

        const headerLabelNode = isSortable
          ? h(
              "button",
              {
                type: "button",
                class: "hf-data-table__sort-btn rk-data-table__sort-btn",
                onClick: () => handleSort(colSortKey),
              },
              [h("span", title), sortIcon],
            )
          : h("span", title);

        if (!filterEnabled) {
          if (isSortable) {
            return h(
              "th",
              {
                key: `header-${index}`,
                style: col.props?.style,
                class: "hf-data-table__th--sortable",
                "aria-sort": ariaSort,
              },
              [h("div", { class: "hf-data-table__th-inner" }, [headerLabelNode])],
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
            class: ["hf-data-table__th--filterable", { "hf-data-table__th--sortable": isSortable }],
            "aria-sort": ariaSort,
          },
          [
            h("div", { class: "hf-data-table__th-inner" }, [
              headerLabelNode,
              h(
                "button",
                {
                  type: "button",
                  ref: (el) => {
                    if (el instanceof HTMLElement) {
                      triggerRefs.set(index, el);
                    } else {
                      triggerRefs.delete(index);
                    }
                  },
                  class: [
                    "hf-data-table__filter-trigger",
                    { "hf-data-table__filter-trigger--active": isOpen },
                  ],
                  "aria-expanded": isOpen,
                  "aria-label": `Filter ${title}`,
                  onClick: (event: MouseEvent) => {
                    event.stopPropagation();
                    const wasOpen = openFilterIndex.value === index;
                    toggleFilter(index);
                    if (wasOpen) {
                      restoreTriggerFocus();
                    }
                  },
                },
                [h(HfIcon, { name: "slidersHorizontal", size: 14 })],
              ),
            ]),
            isOpen
              ? h(Teleport, { to: "body", disabled: !props.teleport }, [
                  h(
                    "div",
                    {
                      ref: popoverRef,
                      class: [
                        "hf-data-table__filter-popover",
                        "rk-data-table__filter-popover",
                        {
                          "hf-data-table__filter-popover--portal rk-data-table__filter-popover--portal":
                            props.teleport,
                        },
                      ],
                      onClick: (e: MouseEvent) => e.stopPropagation(),
                    },
                    [filterSlot?.() as VNode],
                  ),
                ])
              : null,
          ],
        );
      });

    const displayRows = (cols: VNode[]) => {
      const activeCol = cols.find((c, idx) => {
        const col = c as ColumnVNode;
        const key = getColumnSortKey(col, idx);
        const sf = getColumnSortField(col);
        return sortField.value && (sortField.value === key || sortField.value === sf);
      }) as ColumnVNode | undefined;

      const sortFn = activeCol?.props?.sortFunction ?? activeCol?.props?.["sort-function"];
      const sortVal = activeCol?.props?.sortValue ?? activeCol?.props?.["sort-value"];
      const sortKey = activeCol ? getColumnSortField(activeCol) : (sortField.value ?? undefined);

      const sorted = sortData(rawRows(), {
        sortKey,
        sortFunction: sortFn,
        sortValue: sortVal,
      });
      if (!props.paginator) return sorted;
      return paginateData(sorted);
    };

    const bodyRows = (cols: VNode[]) =>
      displayRows(cols).map((row, rowIndex) => {
        const typedRow = row as Record<string, unknown>;
        const rowClass = props.rowClass ? props.rowClass(typedRow, rowIndex) : undefined;
        return h(
          "tr",
          {
            key: `row-${rowIndex}`,
            class: rowClass ?? undefined,
            onClick: () => emit("row-click", typedRow),
          },
          cols.map((column, columnIndex) => {
            return h(
              "td",
              {
                key: `cell-${rowIndex}-${columnIndex}`,
                style: (column as ColumnVNode).props?.style,
              },
              renderCellChildren(column, typedRow, rowIndex),
            );
          }),
        );
      });

    return () => {
      const cols = columns();
      return h(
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
              cols.length ? h("thead", [h("tr", headerCells(cols))]) : null,
              h(
                "tbody",
                rawRows().length > 0
                  ? bodyRows(cols)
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
                onPage: (state: {
                  page: number;
                  first: number;
                  rows: number;
                  pageCount: number;
                }) => {
                  internalFirst.value = state.first;
                  emit("page", state);
                  emit("update:first", state.first);
                },
              })
            : null,
        ],
      );
    };
  },
});
</script>
