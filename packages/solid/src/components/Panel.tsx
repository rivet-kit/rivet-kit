import type { BasePanelProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show, createSignal } from "solid-js";

export interface PanelProps extends BasePanelProps<JSX.Element> {
  id?: string;
  class?: string;
  className?: string;
  onToggle?: (collapsed: boolean) => void;
  children?: JSX.Element;
}

export const Panel: Component<PanelProps> = (props) => {
  const [internalCollapsed, setInternalCollapsed] = createSignal(false);
  const isCollapsed = () =>
    props.collapsed !== undefined ? props.collapsed : internalCollapsed();

  const handleToggle = () => {
    if (!props.toggleable) return;
    const next = !isCollapsed();
    setInternalCollapsed(next);
    props.onToggle?.(next);
  };

  return (
    <div
      id={props.id}
      class={`hf-panel rk-panel ${props.toggleable ? "hf-panel--toggleable" : ""} ${props.className || props.class || ""}`.trim()}
    >
      <Show when={props.header}>
        <div class="hf-panel__header" onClick={handleToggle}>
          <div>{props.header}</div>
          <Show when={props.toggleable}>
            <span class="hf-panel__toggle">{isCollapsed() ? "▼" : "▲"}</span>
          </Show>
        </div>
      </Show>
      <Show when={!isCollapsed()}>
        <div class="hf-panel__content">{props.children}</div>
      </Show>
    </div>
  );
};

export const RkPanel = Panel;
export default Panel;
