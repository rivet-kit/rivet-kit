<script lang="ts">
  import type { BasePremiumBadgeProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";
  import HfIcon from "./HfIcon.svelte";

  interface Props extends BasePremiumBadgeProps {
    label?: string;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    isPremium = true,
    label = "Premium",
    class: className = "",
    children,
    ...restProps
  }: Props = $props();
</script>

{#if isPremium}
  <span class={`hf-premium-badge rk-premium-badge ${className}`.trim()} {...restProps}>
    <span class="hf-premium-badge__icon">
      <HfIcon name="crown" size="0.75rem" />
    </span>
    <span class="hf-premium-badge__label">
      {#if children}
        {@render children()}
      {:else}
        {label}
      {/if}
    </span>
  </span>
{/if}
