import type { BaseStatsCardProps } from "@rivet-kit/core";
import type { Component } from "solid-js";
import { Show } from "solid-js";

export interface StatsCardProps extends BaseStatsCardProps {
  id?: string;
  helpText?: string;
  [key: string]: unknown;
}

export const StatsCard: Component<StatsCardProps> = (props) => {
  return (
    <div
      id={props.id}
      class={`hf-stats-card ${props.className || props.class || ""}`.trim()}
      data-color={props.color || "green"}
    >
      <div class="hf-stats-card__header flex items-center justify-between">
        <span class="hf-stats-card__label text-xs uppercase tracking-wider font-semibold text-slate-400">
          {props.label}
        </span>
      </div>
      <div class="hf-stats-card__value text-2xl font-black mt-2 text-white">{props.value}</div>
      <Show when={props.helpText}>
        <div class="hf-stats-card__help text-xs text-emerald-400/80 mt-1">{props.helpText}</div>
      </Show>
    </div>
  );
};

export const RkStatsCard = StatsCard;
export default StatsCard;
