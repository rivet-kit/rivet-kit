<script setup lang="ts">
const props = defineProps<{
  modelValue?: string | number | null | Array<string | number>
  options?: Array<Record<string, unknown> | string | number>
  optionLabel?: string
  optionValue?: string
  placeholder?: string
  disabled?: boolean
  multiple?: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string | number | null | Array<string | number>]
  change: [value: string | number | null | Array<string | number>]
}>()

function resolveOptionValue(option: Record<string, unknown> | string | number) {
  if (typeof option === 'object' && option !== null) {
    return props.optionValue ? String(option[props.optionValue] ?? '') : option.value ?? option.label ?? ''
  }
  return option
}

function resolveOptionLabel(option: Record<string, unknown> | string | number) {
  if (typeof option === 'object' && option !== null) {
    return props.optionLabel ? String(option[props.optionLabel] ?? '') : option.label ?? String(option.value ?? '')
  }
  return String(option)
}

function onChange(event: Event) {
  const target = event.target as HTMLSelectElement
  const value = props.multiple
    ? Array.from(target.selectedOptions).map((option) => option.value)
    : target.value
  emit('update:modelValue', value)
  emit('change', value)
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
    <option v-for="(option, index) in options ?? []" :key="String(resolveOptionValue(option)) + '-' + index" :value="resolveOptionValue(option)">
      {{ resolveOptionLabel(option) }}
    </option>
  </select>
</template>
