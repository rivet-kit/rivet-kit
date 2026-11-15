import type { BasePremiumBadgeProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show } from "solid-js";
import { HfIcon } from "./HfIcon";

export interface PremiumBadgeProps extends BasePremiumBadgeProps {
  id?: string;
  label?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export const PremiumBadge: Component<PremiumBadgeProps> = (props) => {
  const isVisible = () => props.isPremium !== false;

  return (
    <Show when={isVisible()}>
      <span
        id={props.id}
        class={`hf-premium-badge rk-premium-badge ${props.className || props.class || ""}`.trim()}
      >
        <span class="hf-premium-badge__icon">
          <HfIcon name="crown" size="0.75rem" />
        </span>
        <span class="hf-premium-badge__label">{props.children ?? props.label ?? "Premium"}</span>
      </span>
    </Show>
  );
};

export const RkPremiumBadge = PremiumBadge;
export default PremiumBadge;
