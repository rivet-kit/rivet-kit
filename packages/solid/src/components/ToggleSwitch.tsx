import type { BaseToggleSwitchProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";

export interface ToggleSwitchProps extends BaseToggleSwitchProps {
  id?: string;
  checked?: boolean;
  class?: string;
  className?: string;
  onChange?: (checked: boolean) => void;
  onClick?: JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent>;
}

export const ToggleSwitch: Component<ToggleSwitchProps> = (props) => {
  const handleClick: JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent> = (e) => {
    if (props.disabled) return;
    props.onChange?.(!props.checked);
    if (typeof props.onClick === "function") {
      props.onClick(e);
    }
  };

  return (
    <button
      type="button"
      role="switch"
      id={props.id}
      aria-checked={props.checked}
      disabled={props.disabled}
      class={`hf-toggle-switch ${props.checked ? "hf-toggle-switch--active" : ""} ${props.className || props.class || ""}`.trim()}
      onClick={handleClick}
    >
      <span class="hf-toggle-switch__thumb" />
    </button>
  );
};

export const RkToggleSwitch = ToggleSwitch;
export default ToggleSwitch;
