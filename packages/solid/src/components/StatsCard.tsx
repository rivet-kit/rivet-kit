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
  const resolvedLabel = () => props.label ?? props.title ?? "";
  const resolvedHelp = () => props.help ?? props.helpText;
  const changeClass = () =>
    props.changeDirection === "positive"
      ? "hf-stats-card__change--positive rk-stats-card__change--positive"
      : props.changeDirection === "negative"
        ? "hf-stats-card__change--negative rk-stats-card__change--negative"
        : "";

  return (
    <div
      id={props.id}
      class={`hf-stats-card rk-stats-card ${props.highlight ? "hf-stats-card--highlight rk-stats-card--highlight" : ""} ${props.className || props.class || ""}`.trim()}
      data-color={props.color || "green"}
    >
      <div class="hf-stats-card__header rk-stats-card__header">
        <span class="hf-stats-card__label rk-stats-card__label">{resolvedLabel()}</span>
        <Show when={props.change !== undefined}>
          <span class={`hf-stats-card__change rk-stats-card__change ${changeClass()}`.trim()}>
            {props.change}
          </span>
        </Show>
        <Show when={props.icon}>
          <span class="hf-stats-card__icon rk-stats-card__icon" aria-hidden="true">
            <HfIcon name={props.icon} size={20} />
          </span>
        </Show>
      </div>
      <div class="hf-stats-card__value rk-stats-card__value">{props.value}</div>
      <Show when={resolvedHelp()}>
        <div class="hf-stats-card__help rk-stats-card__help">{resolvedHelp()}</div>
      </Show>
      {props.children}
    </div>
  );
};

export const RkStatsCard = StatsCard;
export default StatsCard;
