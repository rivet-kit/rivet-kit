<script setup lang="ts">
import type { BaseProgressSpinnerProps } from "@rivet-kit/core";

export type ProgressSpinnerProps = BaseProgressSpinnerProps;

withDefaults(defineProps<ProgressSpinnerProps>(), {
  strokeWidth: "4",
  animationDuration: "1.5s",
});
</script>

<template>
  <div class="hf-progressspinner rk-progressspinner">
    <svg class="hf-progressspinner__svg" viewBox="0 0 50 50">
      <circle
        class="hf-progressspinner__track"
        cx="25"
        cy="25"
        r="20"
        stroke="currentColor"
        :stroke-width="strokeWidth"
        fill="none"
      />
      <circle
        class="hf-progressspinner__circle"
        cx="25"
        cy="25"
        r="20"
        stroke="currentColor"
        :stroke-width="strokeWidth"
        stroke-linecap="round"
        stroke-dasharray="80"
        stroke-dashoffset="60"
        fill="none"
      />
    </svg>
  </div>
</template>
