<script setup lang="ts">
import type { BaseTextareaProps } from "@rivet-kit/core";

export interface TextareaProps extends BaseTextareaProps {
  modelValue?: string | null;
}

defineProps<TextareaProps>();

const emit = defineEmits<{
  "update:modelValue": [value: string];
  input: [value: string];
  focus: [event: FocusEvent];
  blur: [event: FocusEvent];
}>();

function onInput(event: Event) {
  const value = (event.target as HTMLTextAreaElement).value;
  emit("update:modelValue", value);
  emit("input", value);
}
</script>

<template>
  <textarea
    :value="modelValue ?? ''"
    :placeholder="placeholder"
    :disabled="disabled"
    :required="required"
    :rows="rows ?? 4"
    class="hf-textarea"
    @input="onInput"
    @focus="$emit('focus', $event)"
    @blur="$emit('blur', $event)"
  />
</template>
