<script lang="ts">
  import type { BaseRadioButtonProps } from "@rivet-kit/core";

  interface Props extends BaseRadioButtonProps<string | number> {
    checked?: boolean;
    onchange?: (value: string | number | undefined) => void;
    class?: string;
    [key: string]: unknown;
  }

  let {
    checked = $bindable(false),
    value,
    name,
    disabled = false,
    onchange,
    class: className = "",
    ...restProps
  }: Props = $props();
</script>

<input
  type="radio"
  {checked}
  {value}
  {name}
  {disabled}
  onchange={() => {
    checked = true;
    onchange?.(value);
  }}
  class={`hf-radio rk-radio ${className}`.trim()}
  {...restProps}
/>
