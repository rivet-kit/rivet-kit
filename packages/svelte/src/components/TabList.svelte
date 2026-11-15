<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let { class: className = "", children, ...restProps }: Props = $props();
</script>

<div role="tablist" class={`hf-tabs__list rk-tablist ${className}`.trim()} {...restProps}>
  {#if children}
    {@render children()}
  {/if}
</div>
