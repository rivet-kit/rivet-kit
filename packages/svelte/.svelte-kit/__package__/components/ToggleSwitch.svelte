<script lang="ts">
  import type { BaseToggleSwitchProps } from "@rivet-kit/core";

  interface Props extends BaseToggleSwitchProps {
    checked?: boolean;
    id?: string;
    class?: string;
    onchange?: (checked: boolean) => void;
  }

  let {
    checked = $bindable(false),
    id,
    disabled = false,
    class: className = "",
    onchange,
    ...restProps
  }: Props = $props();

  function toggle() {
    if (disabled) return;
    checked = !checked;
    onchange?.(checked);
  }
</script>

<button
  type="button"
  role="switch"
  aria-checked={checked}
  {id}
  {disabled}
  onclick={toggle}
  class={`hf-toggle-switch ${checked ? "hf-toggle-switch--active" : ""} ${className}`.trim()}
  {...restProps}
>
  <span class="hf-toggle-switch__thumb"></span>
</button>
