<script lang="ts">
  import type { BaseTextareaProps } from "@rivet-kit/core";

  interface Props extends BaseTextareaProps {
    value?: string;
    invalid?: boolean;
    size?: "sm" | "md" | "lg" | "small" | "large";
    class?: string;
    [key: string]: unknown;
  }

  let {
    value = $bindable(""),
    rows = 3,
    cols,
    placeholder,
    disabled = false,
    invalid = false,
    size,
    class: className = "",
    ...restProps
  }: Props = $props();

  const sizeClass = $derived(
    size === "sm" || size === "small"
      ? "hf-input--sm"
      : size === "lg" || size === "large"
        ? "hf-input--lg"
        : "",
  );
</script>

<textarea
  bind:value
  {rows}
  {cols}
  {placeholder}
  {disabled}
  class={`hf-input hf-textarea rk-textarea ${sizeClass} ${invalid ? "hf-input--invalid" : ""} ${className}`.trim()}
  {...restProps}
></textarea>
