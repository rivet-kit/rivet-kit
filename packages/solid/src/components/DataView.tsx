import type { BaseDataViewProps } from "@rivet-kit/core";
import type { JSX } from "solid-js";
import { For } from "solid-js";

export interface DataViewProps<TItem = Record<string, unknown>> extends BaseDataViewProps<TItem> {
  itemTemplate?: (item: TItem, index: number) => JSX.Element;
  id?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export function DataView<TItem = Record<string, unknown>>(
  props: DataViewProps<TItem>,
): JSX.Element {
  const layoutClass = () => (props.layout === "grid" ? "hf-dataview--grid" : "hf-dataview--list");

  return (
    <div
      id={props.id}
      class={`hf-dataview rk-dataview ${layoutClass()} ${props.className || props.class || ""}`.trim()}
    >
      <For each={props.value || []}>
        {(item, idx) => (
          <div class="hf-dataview__item">
            {props.itemTemplate ? props.itemTemplate(item, idx()) : String(item)}
          </div>
        )}
      </For>
      {props.children}
    </div>
  );
}

export const RkDataView = DataView;
export default DataView;
