<script setup lang="ts">
import type { BaseStepsProps } from "@rivet-kit/core";

withDefaults(defineProps<BaseStepsProps>(), {
  model: () => [],
  activeStep: 0,
});
</script>

<template>
  <div class="hf-steps rk-steps">
    <div
      v-for="(item, index) in model"
      :key="index"
      :class="[
        'hf-steps__item',
        {
          'hf-steps__item--active': index === activeStep,
          'hf-steps__item--completed': index < activeStep,
        },
      ]"
    >
      <div class="hf-steps__number">
        {{ index < activeStep ? "✓" : index + 1 }}
      </div>
      <span class="hf-steps__label">{{ item.label }}</span>
    </div>
  </div>
</template>
