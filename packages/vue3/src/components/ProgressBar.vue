<script setup lang="ts">
import { computed } from "vue";
import type { BaseProgressBarProps } from "@rivet-kit/core";

export type ProgressBarProps = BaseProgressBarProps;

const props = withDefaults(defineProps<ProgressBarProps>(), {
  value: 0,
  mode: "determinate",
  showValue: true,
});

const isIndeterminate = computed(() => props.mode === "indeterminate");
</script>

<template>
  <div
    :class="['hf-progressbar rk-progressbar', { 'hf-progressbar--indeterminate': isIndeterminate }]"
    role="progressbar"
    aria-label="Progress"
    :aria-valuenow="value"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <div
      v-if="mode === 'determinate'"
      class="hf-progressbar__value"
      :style="{ width: `${Math.min(Math.max(value, 0), 100)}%` }"
    />
    <span v-if="showValue && mode === 'determinate'" class="hf-progressbar__label"
      >{{ value }}%</span
    >
    <div v-else-if="mode === 'indeterminate'" class="hf-progressbar__value" />
  </div>
</template>
