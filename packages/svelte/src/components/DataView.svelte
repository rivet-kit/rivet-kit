<script lang="ts">
  import type { BaseDataViewProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props extends BaseDataViewProps<unknown> {
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    value = [],
    layout = "list",
    class: className = "",
    children,
    ...restProps
  }: Props = $props();
  const layoutClass = $derived(layout === "grid" ? "hf-dataview--grid" : "hf-dataview--list");
</script>

<div
  class={`hf-dataview rk-dataview ${layoutClass} ${className}`.trim()}
  {...restProps}
>
  {#each value as item, idx (idx)}
    <div class="hf-dataview__item">{typeof item === "object" ? JSON.stringify(item) : String(item)}</div>
  {/each}
  {#if children}
    {@render children()}
  {/if}
</div>
