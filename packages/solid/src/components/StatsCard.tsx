import type { BaseStatsCardProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show } from "solid-js";
import { HfIcon } from "./HfIcon";

export interface StatsCardProps extends BaseStatsCardProps {
  id?: string;
  class?: string;
  className?: string;
  helpText?: string;
  children?: JSX.Element;
}

export const StatsCard: Component<StatsCardProps> = (props) => {
  return (
    <div
      id={props.id}
      class={`hf-stats-card ${props.highlight ? "hf-stats-card--highlight" : ""} ${props.className || props.class || ""}`.trim()}
      data-color={props.color || "green"}
    >
      <div class="hf-stats-card__header">
        <span class="hf-stats-card__label">{props.label}</span>
        <Show when={props.icon}>
          <span class="hf-stats-card__icon" aria-hidden="true">
            <HfIcon name={props.icon} size={20} />
          </span>
        </Show>
      </div>
      <div class="hf-stats-card__value">{props.value}</div>
      <Show when={props.helpText}>
        <div class="hf-stats-card__help">{props.helpText}</div>
      </Show>
      {props.children}
    </div>
  );
};

export const RkStatsCard = StatsCard;
export default StatsCard;
