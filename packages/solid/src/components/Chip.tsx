import type { BaseChipProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show } from "solid-js";
import { HfIcon } from "./HfIcon";

export interface ChipProps extends BaseChipProps {
  id?: string;
  class?: string;
  className?: string;
  onRemove?: (e: MouseEvent) => void;
  children?: JSX.Element;
}

export const Chip: Component<ChipProps> = (props) => {
  return (
    <div
      id={props.id}
      class={`hf-chip rk-chip ${props.removable ? "hf-chip--removable" : ""} ${props.className || props.class || ""}`.trim()}
    >
      <Show when={props.image}>
        <img src={props.image} class="hf-chip__image" alt="" />
      </Show>
      <Show when={!props.image && props.icon}>
        <span class="hf-chip__icon" aria-hidden="true">
          <HfIcon name={props.icon} size={14} />
        </span>
      </Show>
      <span class="hf-chip__label">{props.children ?? props.label}</span>
      <Show when={props.removable}>
        <button
          type="button"
          aria-label="Remove"
          class="hf-chip__remove"
          onClick={(e) => props.onRemove?.(e)}
        >
          ×
        </button>
      </Show>
    </div>
  );
};

export const RkChip = Chip;
export default Chip;
