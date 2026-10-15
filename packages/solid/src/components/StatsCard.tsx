import type { BaseStatsCardProps } from "@rivet-kit/core";
import type { Component } from "solid-js";
import { Show } from "solid-js";

export interface StatsCardProps extends BaseStatsCardProps {
  id?: string;
  class?: string;
  className?: string;
  helpText?: string;
}

export const StatsCard: Component<StatsCardProps> = (props) => {
  return (
    <div
      id={props.id}
      class={`hf-stats-card ${props.className || props.class || ""}`.trim()}
      data-color={props.color || "green"}
    >
      <div class="hf-stats-card__header">
        <span class="hf-stats-card__label">{props.label}</span>
      </div>
      <div class="hf-stats-card__value">{props.value}</div>
      <Show when={props.helpText}>
        <div class="hf-stats-card__help">{props.helpText}</div>
      </Show>
    </div>
  );
};

export const RkStatsCard = StatsCard;
export default StatsCard;
