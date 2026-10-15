<script setup lang="ts">
import type { BaseSelectProps } from "@rivet-kit/core";

export interface SelectProps<TOption = unknown> extends BaseSelectProps<TOption> {
  modelValue?: unknown;
  multiple?: boolean;
}

const props = defineProps<SelectProps>();

const emit = defineEmits<{
  "update:modelValue": [value: string | number | null | Array<string | number>];
  change: [value: string | number | null | Array<string | number>];
}>();

function resolveOptionValue(option: unknown) {
  if (typeof option === "object" && option !== null) {
    const record = option as Record<string, unknown>;
    return props.optionValue
      ? String(record[props.optionValue] ?? "")
      : (record.value ?? record.label ?? "");
  }
  return option;
}

function resolveOptionLabel(option: unknown) {
  if (typeof option === "object" && option !== null) {
    const record = option as Record<string, unknown>;
    return props.optionLabel
      ? String(record[props.optionLabel] ?? "")
      : (record.label ?? String(record.value ?? ""));
  }
  return String(option);
}

function onChange(event: Event) {
  const target = event.target as HTMLSelectElement;
  const value = props.multiple
    ? Array.from(target.selectedOptions).map((option) => option.value)
    : target.value;
  emit("update:modelValue", value);
  emit("change", value);
}
</script>

<template>
  <select
    :value="modelValue ?? (multiple ? [] : '')"
    :disabled="disabled"
    :multiple="multiple"
    class="hf-select"
    @change="onChange"
  >
    <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
    <option
      v-for="(option, index) in options ?? []"
      :key="String(resolveOptionValue(option)) + '-' + index"
      :value="resolveOptionValue(option)"
    >
      {{ resolveOptionLabel(option) }}
    </option>
  </select>
</template>
