<script setup lang="ts">
import type { BaseToggleSwitchProps } from "@rivet-kit/core";

export interface ToggleSwitchProps extends BaseToggleSwitchProps {
  modelValue?: boolean;
}

defineProps<ToggleSwitchProps>();
const emit = defineEmits<{ "update:modelValue": [value: boolean] }>();
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="!!modelValue"
    :class="['hf-toggle-switch', { 'hf-toggle-switch--active': modelValue }]"
    @click="emit('update:modelValue', !modelValue)"
  >
    <span class="hf-toggle-switch__thumb" />
  </button>
</template>

<style scoped>
/* @layer components + :where() — see Button.vue's own comment for why this
   is required (Tailwind v4 layer ordering + Vue scoped-style specificity),
   the same reasoning applies verbatim here. */
@layer properties, theme, base, components, utilities;

@layer components {
  :where(.hf-toggle-switch) {
    --hf-toggle-track-off: rgba(23, 49, 36, 0.16);
    --hf-toggle-track-on: var(--color-forest-500, #3a9153);
    position: relative;
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    width: 2.75rem;
    height: 1.5rem;
    padding: 0.15rem;
    border: none;
    border-radius: 999px;
    background: var(--hf-toggle-track-off);
    cursor: pointer;
    transition: background-color 160ms ease;
  }

  :where(.hf-toggle-switch--active) {
    background: var(--hf-toggle-track-on);
  }

  :where(.hf-toggle-switch):focus-visible {
    outline: 2px solid rgba(118, 207, 145, 0.8);
    outline-offset: 2px;
  }

  :where(.hf-toggle-switch__thumb) {
    width: 1.2rem;
    height: 1.2rem;
    border-radius: 999px;
    background: var(--color-surface-raised, #ffffff);
    box-shadow: 0 1px 3px rgba(23, 49, 36, 0.28);
    transition: transform 160ms ease;
  }

  :where(.hf-toggle-switch--active) :where(.hf-toggle-switch__thumb) {
    transform: translateX(1.25rem);
  }
}
</style>
