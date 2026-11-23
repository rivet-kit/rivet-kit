<script lang="ts">
  import type { BaseStatsCardProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";
  import HfIcon from "./HfIcon.svelte";

  interface Props extends Partial<BaseStatsCardProps> {
    label?: string;
    title?: string;
    value: string | number;
    icon?: string;
    help?: string;
    helpText?: string;
    color?: BaseStatsCardProps["color"];
    highlight?: boolean;
    change?: string | number;
    changeDirection?: BaseStatsCardProps["changeDirection"];
    class?: string;
    className?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    label,
    title,
    value,
    icon,
    help,
    helpText,
    color = "green",
    highlight = false,
    change,
    changeDirection = "neutral",
    class: classProp = "",
    className = "",
    children,
    ...restProps
  }: Props = $props();

  const resolvedLabel = $derived(label ?? title ?? "");
  const resolvedHelp = $derived(help ?? helpText);
  const changeClass = $derived(
    changeDirection === "positive"
      ? "hf-stats-card__change--positive rk-stats-card__change--positive"
      : changeDirection === "negative"
        ? "hf-stats-card__change--negative rk-stats-card__change--negative"
        : "",
  );
</script>

<div
  class={`hf-stats-card rk-stats-card ${highlight ? "hf-stats-card--highlight rk-stats-card--highlight" : ""} ${classProp} ${className}`.trim()}
  data-color={color}
  {...restProps}
>
  <div class="hf-stats-card__header rk-stats-card__header">
    <span class="hf-stats-card__label rk-stats-card__label">
      {resolvedLabel}
    </span>
    {#if change !== undefined}
      <span class={`hf-stats-card__change rk-stats-card__change ${changeClass}`.trim()}>
        {change}
      </span>
    {/if}
    {#if icon}
      <span class="hf-stats-card__icon rk-stats-card__icon" aria-hidden="true">
        <HfIcon name={icon} size={20} />
      </span>
    {/if}
  </div>
  <div class="hf-stats-card__value rk-stats-card__value">
    {value}
  </div>
  {#if resolvedHelp}
    <div class="hf-stats-card__help rk-stats-card__help">
      {resolvedHelp}
    </div>
  {/if}
  {#if children}
    {@render children()}
  {/if}
</div>
