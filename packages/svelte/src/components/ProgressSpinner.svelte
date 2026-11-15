<script lang="ts">
  import type { BaseProgressSpinnerProps } from "@rivet-kit/core";

  interface Props extends BaseProgressSpinnerProps {
    size?: number;
    class?: string;
    [key: string]: unknown;
  }

  let { size = 32, class: className = "", ...restProps }: Props = $props();
</script>

<div
  class={`hf-progressspinner rk-progressspinner ${className}`.trim()}
  style={`width: ${size}px; height: ${size}px`}
  role="status"
  {...restProps}
></div>
