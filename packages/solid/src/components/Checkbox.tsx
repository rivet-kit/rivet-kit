import type { BaseCheckboxProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";

export interface CheckboxProps extends BaseCheckboxProps {
  id?: string;
  checked?: boolean;
  class?: string;
  className?: string;
  onChange?: JSX.EventHandlerUnion<HTMLInputElement, Event>;
}

export const Checkbox: Component<CheckboxProps> = (props) => {
  return (
    <input
      type="checkbox"
      id={props.id}
      checked={props.checked}
      disabled={props.disabled}
      class={`hf-checkbox ${props.className || props.class || ""}`.trim()}
      onChange={props.onChange}
    />
  );
};

export const RkCheckbox = Checkbox;
export default Checkbox;
