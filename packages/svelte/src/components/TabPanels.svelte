<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let { class: className = "", children, ...restProps }: Props = $props();
</script>

<div class={`hf-tabs__panels rk-tabpanels ${className}`.trim()} {...restProps}>
  {#if children}
    {@render children()}
  {/if}
</div>
