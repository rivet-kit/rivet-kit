<script setup lang="ts">
defineProps<{
  modelValue?: number | null;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  disabled?: boolean;
  suffix?: string;
  showButtons?: boolean;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: number];
  input: [value: number];
}>();

function onInput(event: Event) {
  const value = Number((event.target as HTMLInputElement).value);
  emit("update:modelValue", Number.isFinite(value) ? value : 0);
  emit("input", Number.isFinite(value) ? value : 0);
}
</script>

<template>
  <input
    :value="modelValue ?? 0"
    :min="min"
    :max="max"
    :step="step ?? 1"
    :placeholder="placeholder"
    :disabled="disabled"
    class="hf-input hf-input--number"
    type="number"
    @input="onInput"
  />
</template>
