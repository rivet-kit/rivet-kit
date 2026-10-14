import type { BaseButtonProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show } from "solid-js";

export interface ButtonProps extends BaseButtonProps {
  type?: "button" | "submit" | "reset";
  id?: string;
  onClick?: JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent>;
  children?: JSX.Element;
  [key: string]: unknown;
}

export const Button: Component<ButtonProps> = (props) => {
  const classes = () =>
    [
      "hf-btn",
      props.severity && props.severity !== "primary" ? `hf-btn--${props.severity}` : "",
      props.size ? `hf-btn--${props.size}` : "",
      props.loading ? "hf-btn--loading" : "",
      props.className || props.class || "",
    ]
      .filter(Boolean)
      .join(" ");

  return (
    <button
      type={props.type || "button"}
      id={props.id}
      class={classes()}
      disabled={props.disabled || props.loading}
      aria-busy={props.loading ? "true" : undefined}
      onClick={props.onClick}
    >
      <Show when={props.loading}>
        <svg
          class="animate-spin mr-2"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25" />
          <path d="M12 2a10 10 0 0 1 10 10" />
        </svg>
      </Show>
      <Show when={props.icon && !props.loading}>
        <span class="hf-btn__icon">{props.icon}</span>
      </Show>
      <Show when={props.label}>
        <span class="hf-btn__label">{props.label}</span>
      </Show>
      {props.children}
    </button>
  );
};

export const RkButton = Button;
export default Button;
