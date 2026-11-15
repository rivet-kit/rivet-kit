<script lang="ts">
  import type { BaseBreadcrumbProps } from "@rivet-kit/core";

  interface Props extends BaseBreadcrumbProps {
    class?: string;
    [key: string]: unknown;
  }

  let { model = [], home, class: className = "", ...restProps }: Props = $props();
</script>

<nav class={`hf-breadcrumb rk-breadcrumb ${className}`.trim()} aria-label="Breadcrumb" {...restProps}>
  {#if home}
    <span class="hf-breadcrumb__item">
      {#if home.url}
        <a href={home.url} class="hf-breadcrumb__link">{home.label || "Home"}</a>
      {:else}
        <span class="hf-breadcrumb__home">{home.label || "Home"}</span>
      {/if}
      <span class="hf-breadcrumb__separator">/</span>
    </span>
  {/if}
  {#each model as item, index (index)}
    <span class="hf-breadcrumb__item">
      {#if item.url}
        <a href={item.url} class="hf-breadcrumb__link">{item.label}</a>
      {:else}
        <span class="hf-breadcrumb__label">{item.label}</span>
      {/if}
    </span>
    {#if index < model.length - 1}
      <span class="hf-breadcrumb__separator">/</span>
    {/if}
  {/each}
</nav>
