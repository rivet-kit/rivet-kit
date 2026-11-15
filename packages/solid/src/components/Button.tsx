import type { BaseButtonProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show } from "solid-js";
import { HfIcon } from "./HfIcon";

export interface ButtonProps extends BaseButtonProps {
  type?: "button" | "submit" | "reset";
  id?: string;
  class?: string;
  className?: string;
  onClick?: JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent>;
  children?: JSX.Element;
}

const SEVERITIES = new Set([
  "primary",
  "secondary",
  "success",
  "info",
  "warn",
  "warning",
  "danger",
  "contrast",
]);
const VARIANTS = new Set(["solid", "outlined", "ghost", "link"]);

export const Button: Component<ButtonProps> = (props) => {
  const resolvedSeverity = () => {
    if (props.variant && SEVERITIES.has(props.variant)) {
      return props.variant === "warning" ? "warn" : props.variant;
    }
    if (props.severity) {
      return props.severity === "warning" ? "warn" : props.severity;
    }
    return "primary";
  };

  const resolvedVariant = () => {
    if (props.variant && VARIANTS.has(props.variant)) {
      return props.variant;
    }
    return "solid";
  };

  const resolvedSize = () => {
    const normalized = (props.size || "md").toLowerCase();
    if (normalized === "small") return "sm";
    if (normalized === "large") return "lg";
    return normalized;
  };

  const isIconOnly = () => Boolean(props.icon && !props.label && !props.children);

  const classes = () => {
    const rawSize = props.size ? props.size.toLowerCase() : "";
    return [
      "hf-btn",
      `hf-btn--${resolvedVariant()}`,
      `hf-btn--${resolvedSeverity()}`,
      `hf-btn--${resolvedSize()}`,
      // Backwards compatibility with test asserting hf-btn--small or hf-btn--large
      rawSize === "small" || rawSize === "large" ? `hf-btn--${rawSize}` : "",
      props.rounded ? "hf-btn--rounded" : "",
      props.text ? "hf-btn--text" : "",
      isIconOnly() ? "hf-btn--icon-only" : "",
      props.loading ? "hf-btn--loading" : "",
      props.className || props.class || "",
    ]
      .filter(Boolean)
      .join(" ");
  };

  const handleClick: JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent> = (e) => {
    if (props.disabled || props.loading) {
      e.preventDefault();
      return;
    }
    if (typeof props.onClick === "function") {
      props.onClick(e);
    }
  };

  return (
    <button
      type={props.type || "button"}
      id={props.id}
      class={classes()}
      disabled={props.disabled || props.loading}
      aria-busy={props.loading ? "true" : undefined}
      onClick={handleClick}
    >
      <Show when={props.loading}>
        <svg
          class="hf-btn__spinner"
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
        <span class="hf-btn__icon">
          <Show when={typeof props.icon === "string"} fallback={props.icon}>
            <HfIcon name={props.icon as string} />
          </Show>
        </span>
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
