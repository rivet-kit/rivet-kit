<script lang="ts">
  import type { BaseInputNumberProps } from "@rivet-kit/core";

  interface Props extends BaseInputNumberProps {
    value?: number;
    onchange?: (value: number | undefined) => void;
    class?: string;
    [key: string]: unknown;
  }

  let {
    value = $bindable(),
    min,
    max,
    step = 1,
    disabled = false,
    placeholder,
    size: _size,
    invalid: _invalid,
    onchange,
    class: className = "",
    ...restProps
  }: Props = $props();

  function handleInput(e: Event) {
    const raw = (e.target as HTMLInputElement).value;
    if (raw === "") {
      value = undefined;
      onchange?.(undefined);
      return;
    }
    const parsed = Number(raw);
    if (!Number.isNaN(parsed)) {
      value = parsed;
      onchange?.(parsed);
    }
  }
</script>

<input
  type="number"
  value={value ?? ""}
  {min}
  {max}
  {step}
  {disabled}
  {placeholder}
  oninput={handleInput}
  onchange={handleInput}
  class={`hf-input hf-input--number ${className}`.trim()}
  {...restProps}
/>
