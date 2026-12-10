<script lang="ts">
// HfDataTable reads this component's raw child VNodes (props + #body slot)
// off its own default slot without ever mounting them — see DataTable.vue's
// ColumnVNode comment. `<script setup>` has no equivalent for declaring a
// component that's only ever inspected, never rendered, so this stays on
// the Options API `setup()` render-function form.
import { defineComponent, h } from "vue";
import type { BaseColumnProps } from "@rivet-kit/core";

export interface ColumnProps extends BaseColumnProps {
  style?: string;
  showFilterMenu?: boolean;
}

export default defineComponent({
  name: "HfColumn",
  props: {
    field: { type: String, default: "" },
    header: { type: String, default: "" },
    sortable: { type: Boolean, default: false },
    sortField: { type: String, default: undefined },
    sortFunction: {
      type: Function as unknown as () => (
        a: Record<string, unknown>,
        b: Record<string, unknown>,
      ) => number,
      default: undefined,
    },
    sortValue: {
      type: Function as unknown as () => (row: Record<string, unknown>) => unknown,
      default: undefined,
    },
    style: { type: String, default: undefined },
    // Read directly off this component's raw VNode props by
    // HfDataTable — see its header-cell rendering. Column itself is never
    // mounted (see file header comment), so this declaration exists only
    // for template type-checking, not runtime behavior.
    showFilterMenu: { type: Boolean, default: true },
  },
  setup(props, { slots }) {
    return () =>
      h("td", { class: "hf-column", style: props.style }, [
        slots.default?.() ?? null,
        slots.body?.({ data: {}, index: 0 }) ?? null,
      ]);
  },
});
</script>

<style scoped>
/* @layer components + :where() — see Button.vue's own comment for why this
   is required (Tailwind v4 layer ordering + Vue scoped-style specificity),
   the same reasoning applies verbatim here. */
@layer properties, theme, base, components, utilities;

@layer components {
  :where(.hf-column) {
    vertical-align: middle;
  }
}
</style>
