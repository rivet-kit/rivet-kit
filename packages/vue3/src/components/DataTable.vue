<!-- eslint-disable vue/component-api-style -->
<script lang="ts">
// This component inspects its default slot's raw child VNodes (via
// `slots.default()`) to read each `<Column>`'s declared props and #body
// slot without mounting them — `<script setup>` has no equivalent for that,
// so it stays on the Options API `setup()` render-function form.
import { defineComponent, Fragment, h, onBeforeUnmount, onMounted, ref, type VNode } from "vue";
import HfIcon from "./HfIcon.vue";

// HfDataTable reads column definitions off each child VNode's dynamic
// slot/prop shape (`<Column field="..." header="...">` with optional
// `#body`/`#filter` scoped slots) — Vue's built-in VNode type doesn't model
// this component-specific shape, so a narrow local interface stands in for
// `any`.
interface ColumnVNode {
  props?: {
    field?: string;
    header?: string;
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
  },
  emits: ["row-click"],
  setup(props, { emit, slots }) {
    const rows = (): Record<string, unknown>[] => (props.value ?? []) as Record<string, unknown>[];

    // `<Column v-for>` (and `<template v-if>` groups) compile to a Fragment
    // vnode whose children are the real columns — unwrap those rather than
    // dropping them with the other symbol-typed nodes (comments, text).
    const flatten = (nodes: unknown[]): VNode[] =>
      nodes.flatMap((node) => {
        if (Array.isArray(node)) return flatten(node);
        const vnode = node as VNode | null;
        if (vnode?.type === Fragment && Array.isArray(vnode.children))
          return flatten(vnode.children);
        return vnode && typeof vnode.type !== "symbol" ? [vnode] : [];
      });
    const columns = (): VNode[] => flatten(slots.default?.() ?? []);

    // Per-column filter-menu popover (Column's #filter slot). Only one column's popover
    // is open at a time; `false` (not just `undefined`) on `showFilterMenu` opts a
    // column out, matching the `:show-filter-menu="false"` API for non-filterable columns.
    const openFilterIndex = ref<number | null>(null);
    const wrapRef = ref<HTMLElement | null>(null);

    const toggleFilter = (index: number) => {
      openFilterIndex.value = openFilterIndex.value === index ? null : index;
    };

    const onDocumentClick = (event: MouseEvent) => {
      if (openFilterIndex.value === null) return;
      if (wrapRef.value && !wrapRef.value.contains(event.target as Node)) {
        openFilterIndex.value = null;
      }
    };
    const onDocumentKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") openFilterIndex.value = null;
    };

    onMounted(() => {
      document.addEventListener("click", onDocumentClick);
      document.addEventListener("keydown", onDocumentKeydown);
    });
    onBeforeUnmount(() => {
      document.removeEventListener("click", onDocumentClick);
      document.removeEventListener("keydown", onDocumentKeydown);
    });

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

        if (!filterEnabled) {
          return h("th", { key: `header-${index}`, style: col.props?.style }, title);
        }

        const isOpen = openFilterIndex.value === index;
        return h(
          "th",
          {
            key: `header-${index}`,
            style: col.props?.style,
            class: "hf-data-table__th--filterable",
          },
          [
            h("div", { class: "hf-data-table__th-inner" }, [
              h("span", title),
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
                  // filterSlot()'s return type is intentionally opaque (see ColumnVNode above);
                  // h()'s children overloads have no variant that accepts an unknown-typed array.
                  // oxlint-disable-next-line typescript/no-explicit-any
                  [filterSlot?.()] as any[],
                )
              : null,
          ],
        );
      });

    const bodyRows = () =>
      rows().map((row, rowIndex) => {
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
            { class: ["hf-data-table", { "hf-data-table--striped": props.stripedRows }] },
            [
              columns().length ? h("thead", [h("tr", headerCells())]) : null,
              h(
                "tbody",
                rows().length > 0
                  ? bodyRows()
                  : [
                      h("tr", { class: "hf-data-table__empty-row" }, [
                        // While loading, an empty table means "not fetched
                        // yet", not "no results" — show nothing. Otherwise
                        // prefer the caller's (translated) #empty slot, which
                        // was accepted but never rendered before #257.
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
        ],
      );
  },
});
</script>

<style scoped>
/* @layer components + :where() — see Button.vue's own comment for why this
   is required (Tailwind v4 layer ordering + Vue scoped-style specificity),
   the same reasoning applies verbatim here. */
@layer properties, theme, base, components, utilities;

@layer components {
  :where(.hf-data-table-wrap) {
    width: 100%;
    overflow-x: auto;
    border-radius: 1rem;
  }

  :where(.hf-data-table) {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    background: var(--color-surface, rgba(255, 255, 255, 0.02));
    border: 1px solid var(--color-border-default, rgba(23, 49, 36, 0.12));
    border-radius: var(--radius-xl, 1rem);
    overflow: hidden;
    color: var(--color-text-base, #173124);
  }

  :where(.hf-data-table) th,
  :where(.hf-data-table) td {
    padding: 0.8rem 0.9rem;
    text-align: left;
    border-bottom: 1px solid var(--color-border-subtle, rgba(23, 49, 36, 0.08));
    vertical-align: middle;
  }

  :where(.hf-data-table) th {
    background: var(--color-tint-subtle, rgba(23, 49, 36, 0.03));
    font-size: 0.78rem;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    font-weight: 700;
    color: var(--color-text-soft, #355645);
  }

  :where(.hf-data-table--striped) tr:nth-child(even) {
    background: var(--color-tint-subtle, rgba(23, 49, 36, 0.02));
  }

  :where(.hf-data-table) tr:last-child td {
    border-bottom: none;
  }

  :where(.hf-data-table__empty-row) td {
    padding: 1rem;
    text-align: center;
    color: var(--color-text-muted, #5d7868);
  }

  :where(.hf-data-table__th--filterable) {
    position: relative;
  }

  :where(.hf-data-table__th-inner) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }

  :where(.hf-data-table__filter-trigger) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    padding: 0;
    border: none;
    border-radius: var(--radius-sm, 0.4rem);
    background: transparent;
    color: var(--color-text-soft, #355645);
    cursor: pointer;
    text-transform: none;
    letter-spacing: normal;
    font-weight: 400;
  }

  :where(.hf-data-table__filter-trigger):hover,
  :where(.hf-data-table__filter-trigger--active) {
    background: var(--color-tint-medium, rgba(23, 49, 36, 0.1));
    color: var(--color-text-base, #173124);
  }

  :where(.hf-data-table__filter-popover) {
    position: absolute;
    z-index: 20;
    top: calc(100% + 0.3rem);
    right: 0;
    min-width: 14rem;
    max-width: 20rem;
    padding: 0.75rem;
    border-radius: var(--radius-md, 0.6rem);
    border: 1px solid var(--color-border-default, rgba(23, 49, 36, 0.15));
    background: var(--color-surface-overlay, #ffffff);
    box-shadow: var(--shadow-overlay, 0 0.5rem 1.5rem rgba(23, 49, 36, 0.18));
    text-transform: none;
    letter-spacing: normal;
    font-weight: 400;
  }
}
</style>
