<script lang="ts">
  import type { BaseTagProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props extends BaseTagProps {
    class?: string;
    id?: string;
    children?: Snippet;
  }

  let {
    value,
    severity = "primary",
    rounded = false,
    class: className = "",
    id,
    children,
    ...restProps
  }: Props = $props();

  const severityClass = $derived(severity ? `hf-tag--${severity}` : "");
  const roundedClass = $derived(rounded ? "hf-tag--rounded" : "");
</script>

<span
  {id}
  class={`hf-tag ${severityClass} ${roundedClass} ${className}`.trim()}
  {...restProps}
>
  {#if value}
    {value}
  {/if}
  {#if children}
    {@render children()}
  {/if}
</span>
