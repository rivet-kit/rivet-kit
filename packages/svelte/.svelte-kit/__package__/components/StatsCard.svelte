<script lang="ts">
  import type { BaseStatsCardProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";
  import HfIcon from "./HfIcon.svelte";

  interface Props {
    label: string;
    value: string | number;
    icon?: string;
    helpText?: string;
    color?: BaseStatsCardProps["color"];
    highlight?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    label,
    value,
    icon,
    helpText,
    color = "green",
    highlight = false,
    class: className = "",
    children,
    ...restProps
  }: Props = $props();
</script>

<div
  class={`hf-stats-card ${highlight ? "hf-stats-card--highlight" : ""} ${className}`.trim()}
  data-color={color}
  {...restProps}
>
  <div class="hf-stats-card__header">
    <span class="hf-stats-card__label">
      {label}
    </span>
    {#if icon}
      <span class="hf-stats-card__icon" aria-hidden="true">
        <HfIcon name={icon} size={20} />
      </span>
    {/if}
  </div>
  <div class="hf-stats-card__value">
    {value}
  </div>
  {#if helpText}
    <div class="hf-stats-card__help">
      {helpText}
    </div>
  {/if}
  {#if children}
    {@render children()}
  {/if}
</div>
