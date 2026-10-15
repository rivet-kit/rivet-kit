<script lang="ts">
  import type { BaseInputTextProps } from "@rivet-kit/core";

  interface Props extends BaseInputTextProps {
    value?: string;
    type?: string;
    id?: string;
    placeholder?: string;
    class?: string;
    oninput?: (e: Event) => void;
    onchange?: (e: Event) => void;
  }

  let {
    value = $bindable(""),
    type = "text",
    id,
    placeholder,
    size,
    invalid = false,
    disabled = false,
    class: className = "",
    oninput,
    onchange,
    autocomplete: _autocomplete,
    ...restProps
  }: Props = $props();

  const sizeClass = $derived(size ? `hf-input--${size}` : "");
  const invalidClass = $derived(invalid ? "hf-input--invalid" : "");
</script>

<input
  {type}
  {id}
  {placeholder}
  {disabled}
  bind:value
  class={`hf-input ${sizeClass} ${invalidClass} ${className}`.trim()}
  {oninput}
  {onchange}
  {...restProps}
/>
