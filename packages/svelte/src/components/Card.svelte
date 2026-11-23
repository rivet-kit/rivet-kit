<script lang="ts">
  import type { BaseCardProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props extends BaseCardProps<Snippet | string> {
    class?: string;
    className?: string;
    children?: Snippet;
    footer?: Snippet;
    [key: string]: unknown;
  }

  let {
    title,
    subtitle,
    subTitle,
    class: classProp = "",
    className = "",
    children,
    footer,
    ...restProps
  }: Props = $props();

  const resolvedSubtitle = $derived(subtitle ?? subTitle);
</script>

<div class={`hf-card rk-card ${classProp} ${className}`.trim()} {...restProps}>
  {#if title || resolvedSubtitle}
    <div class="hf-card__header">
      {#if title}
        {#if typeof title === "function"}
          <div class="hf-card__title">{@render title()}</div>
        {:else}
          <h3 class="hf-card__title">{title}</h3>
        {/if}
      {/if}
      {#if resolvedSubtitle}
        {#if typeof resolvedSubtitle === "function"}
          <div class="hf-card__subtitle">{@render resolvedSubtitle()}</div>
        {:else}
          <p class="hf-card__subtitle">{resolvedSubtitle}</p>
        {/if}
      {/if}
    </div>
  {/if}
  {#if children}
    <div class="hf-card__content">
      {@render children()}
    </div>
  {/if}
  {#if footer}
    <div class="hf-card__footer">
      {#if typeof footer === "function"}
        {@render footer()}
      {:else}
        {footer}
      {/if}
    </div>
  {/if}
</div>
