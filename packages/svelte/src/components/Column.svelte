<script lang="ts">
  import type { BaseColumnProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props extends BaseColumnProps {
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let { header, field, class: className = "", children, ...restProps }: Props = $props();
</script>

<th class={`hf-column rk-column ${className}`.trim()} {...restProps}>
  {#if children}
    {@render children()}
  {:else}
    {header ?? field ?? ""}
  {/if}
</th>
