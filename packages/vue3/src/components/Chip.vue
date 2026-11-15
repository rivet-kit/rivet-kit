<script setup lang="ts">
import type { BaseChipProps } from "@rivet-kit/core";

defineProps<BaseChipProps>();

const emit = defineEmits<{
  remove: [event: Event];
}>();
</script>

<template>
  <div :class="['hf-chip rk-chip', { 'hf-chip--removable': removable }]">
    <img v-if="image" :src="image" class="hf-chip__image" alt="" />
    <i v-else-if="icon" :class="icon" />
    <span class="hf-chip__label"
      ><slot>{{ label }}</slot></span
    >
    <button
      v-if="removable"
      type="button"
      aria-label="Remove"
      class="hf-chip__remove"
      @click="emit('remove', $event)"
    >
      ×
    </button>
  </div>
</template>
