<script setup lang="ts">
import type { BaseProgressSpinnerProps } from "@rivet-kit/core";

export type ProgressSpinnerProps = BaseProgressSpinnerProps;

withDefaults(defineProps<ProgressSpinnerProps>(), {
  strokeWidth: "4",
  animationDuration: "1.5s",
});
</script>

<template>
  <div class="rk-progressspinner p-progressspinner inline-flex items-center justify-center w-8 h-8">
    <svg class="animate-spin w-full h-full text-emerald-600" viewBox="0 0 50 50">
      <circle
        class="opacity-25"
        cx="25"
        cy="25"
        r="20"
        stroke="currentColor"
        :stroke-width="strokeWidth"
        fill="none"
      />
      <circle
        class="opacity-75"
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
