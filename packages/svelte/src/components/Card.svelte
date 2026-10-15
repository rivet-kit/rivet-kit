<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    title?: string;
    subtitle?: string;
    class?: string;
    children?: Snippet;
    footer?: Snippet;
    [key: string]: unknown;
  }

  let {
    title,
    subtitle,
    class: className = "",
    children,
    footer,
    ...restProps
  }: Props = $props();
</script>

<div class={`hf-card ${className}`.trim()} {...restProps}>
  {#if title || subtitle}
    <div class="hf-card__header">
      {#if title}
        <h3 class="hf-card__title">{title}</h3>
      {/if}
      {#if subtitle}
        <p class="hf-card__subtitle">{subtitle}</p>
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
      {@render footer()}
    </div>
  {/if}
</div>
