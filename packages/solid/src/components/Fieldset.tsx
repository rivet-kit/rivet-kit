import type { BaseFieldsetProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show, createSignal } from "solid-js";

export interface FieldsetProps extends BaseFieldsetProps<JSX.Element> {
  id?: string;
  class?: string;
  className?: string;
  onToggle?: (collapsed: boolean) => void;
  children?: JSX.Element;
}

export const Fieldset: Component<FieldsetProps> = (props) => {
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
    <fieldset
      id={props.id}
      class={`hf-fieldset rk-fieldset ${props.toggleable ? "hf-fieldset--toggleable" : ""} ${props.className || props.class || ""}`.trim()}
    >
      <Show when={props.legend}>
        <legend class="hf-fieldset__legend" onClick={handleToggle}>
          {props.legend}
          <Show when={props.toggleable}>
            <span class="hf-fieldset__toggle">{isCollapsed() ? "▼" : "▲"}</span>
          </Show>
        </legend>
      </Show>
      <Show when={!isCollapsed()}>
        <div class="hf-fieldset__content">{props.children}</div>
      </Show>
    </fieldset>
  );
};

export const RkFieldset = Fieldset;
export default Fieldset;
