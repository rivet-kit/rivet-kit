<script setup lang="ts">
import type { BaseRadioButtonProps } from "@rivet-kit/core";

export interface RadioButtonProps<TValue = unknown> extends BaseRadioButtonProps<TValue> {
  modelValue?: unknown;
  inputId?: string;
}

const props = defineProps<RadioButtonProps>();

const emit = defineEmits<{ "update:modelValue": [value: unknown] }>();

function onChange() {
  emit("update:modelValue", props.value);
}
</script>

<template>
  <input
    :id="inputId"
    type="radio"
    class="hf-radio"
    :name="name"
    :checked="modelValue === value"
    :disabled="disabled"
    @change="onChange"
  />
</template>

<style scoped>
/* @layer components + :where() — see Button.vue's own comment for why this
   is required (Tailwind v4 layer ordering + Vue scoped-style specificity),
   the same reasoning applies verbatim here. */
@layer properties, theme, base, components, utilities;

@layer components {
  :where(.hf-radio) {
    width: 1.1rem;
    height: 1.1rem;
    flex-shrink: 0;
    accent-color: var(--color-forest-500, #3a9153);
    cursor: pointer;
  }

  :where(.hf-radio):disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
}
</style>
