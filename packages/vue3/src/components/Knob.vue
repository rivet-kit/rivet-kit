<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue?: number;
    min?: number;
    max?: number;
    step?: number;
    size?: number;
    readonly?: boolean;
    strokeWidth?: number;
  }>(),
  {
    modelValue: 0,
    min: 0,
    max: 100,
    step: 1,
    size: 100,
    readonly: false,
    strokeWidth: 14,
  },
);

const percentage = Math.min(
  Math.max((props.modelValue - props.min) / (props.max - props.min || 1), 0),
  1,
);
const radius = 40;
const circumference = 2 * Math.PI * radius;
const strokeDashoffset = circumference - percentage * circumference;
</script>

<template>
  <div
    class="rk-knob p-knob inline-flex items-center justify-center relative"
    :style="{ width: `${size}px`, height: `${size}px` }"
  >
    <svg :width="size" :height="size" viewBox="0 0 100 100" class="transform -rotate-90">
      <circle
        cx="50"
        cy="50"
        :r="radius"
        stroke="currentColor"
        class="text-gray-200 dark:text-gray-700"
        :stroke-width="strokeWidth"
        fill="transparent"
      />
      <circle
        cx="50"
        cy="50"
        :r="radius"
        stroke="currentColor"
        class="text-emerald-500 transition-all duration-300"
        :stroke-width="strokeWidth"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="strokeDashoffset"
        stroke-linecap="round"
        fill="transparent"
      />
    </svg>
    <span class="absolute font-bold text-sm">{{ modelValue }}</span>
  </div>
</template>
