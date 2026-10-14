<script lang="ts">
  import type { BaseStatsCardProps } from "@rivet-kit/core";

  export let label: string;
  export let value: string | number;
  export let helpText: string | undefined = undefined;
  export let color: BaseStatsCardProps["color"] = "green";
  let className: string = "";
  export { className as class };
</script>

<div class={`hf-stats-card ${className}`.trim()} data-color={color} {...$$restProps}>
  <div class="hf-stats-card__header flex items-center justify-between">
    <span class="hf-stats-card__label text-xs uppercase tracking-wider font-semibold text-slate-400">
      {label}
    </span>
  </div>
  <div class="hf-stats-card__value text-2xl font-black mt-2 text-white">
    {value}
  </div>
  {#if helpText}
    <div class="hf-stats-card__help text-xs text-emerald-400/80 mt-1">
      {helpText}
    </div>
  {/if}
</div>
