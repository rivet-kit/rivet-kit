<script lang="ts">
  import type { BaseSelectProps } from "@rivet-kit/core";

  interface Props extends BaseSelectProps {
    value?: string | number;
    invalid?: boolean;
    onchange?: (value: string) => void;
    class?: string;
    [key: string]: unknown;
  }

  let {
    value = $bindable(""),
    options = [],
    optionLabel,
    optionValue,
    placeholder,
    disabled = false,
    size,
    invalid = false,
    onchange,
    class: className = "",
    ...restProps
  }: Props = $props();

  function resolveValue(opt: unknown): string {
    if (typeof opt === "object" && opt !== null) {
      const rec = opt as Record<string, unknown>;
      return optionValue ? String(rec[optionValue] ?? "") : String(rec.value ?? rec.label ?? "");
    }
    return String(opt ?? "");
  }

  function resolveLabel(opt: unknown): string {
    if (typeof opt === "object" && opt !== null) {
      const rec = opt as Record<string, unknown>;
      return optionLabel ? String(rec[optionLabel] ?? "") : String(rec.label ?? rec.value ?? "");
    }
    return String(opt ?? "");
  }

  const sizeClass = $derived(
    size === "sm" || size === "small"
      ? "hf-input--sm"
      : size === "lg" || size === "large"
        ? "hf-input--lg"
        : "",
  );
</script>

<select
  bind:value
  {disabled}
  onchange={(e) => onchange?.((e.target as HTMLSelectElement).value)}
  class={`hf-select rk-select hf-input ${sizeClass} ${invalid ? "hf-input--invalid" : ""} ${className}`.trim()}
  {...restProps}
>
  {#if placeholder}
    <option value="" disabled>{placeholder}</option>
  {/if}
  {#each options as opt, i (i)}
    <option value={resolveValue(opt)}>{resolveLabel(opt)}</option>
  {/each}
</select>
