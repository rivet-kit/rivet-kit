<script lang="ts">
  import type { BaseCheckboxProps } from "@rivet-kit/core";

  interface Props extends BaseCheckboxProps {
    checked?: boolean;
    id?: string;
    class?: string;
    onchange?: (e: Event) => void;
  }

  let {
    checked = $bindable(false),
    id,
    disabled = false,
    class: className = "",
    onchange,
    ...restProps
  }: Props = $props();
</script>

<input
  type="checkbox"
  {id}
  {disabled}
  bind:checked
  class={`hf-checkbox ${className}`.trim()}
  {onchange}
  {...restProps}
/>
