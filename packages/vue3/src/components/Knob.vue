<script setup lang="ts">
import type { BaseKnobProps } from "@rivet-kit/core";

export interface KnobProps extends BaseKnobProps {
  modelValue?: number;
}

const props = withDefaults(defineProps<KnobProps>(), {
  modelValue: 0,
  min: 0,
  max: 100,
  step: 1,
  size: 100,
  readonly: false,
  strokeWidth: 14,
});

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
    class="hf-knob rk-knob"
    :style="{ width: `${size}px`, height: `${size}px` }"
  >
    <svg :width="size" :height="size" viewBox="0 0 100 100" class="hf-knob__svg">
      <circle
        cx="50"
        cy="50"
        :r="radius"
        class="hf-knob__track"
        :stroke-width="strokeWidth"
        fill="transparent"
      />
      <circle
        cx="50"
        cy="50"
        :r="radius"
        class="hf-knob__progress"
        :stroke-width="strokeWidth"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="strokeDashoffset"
        stroke-linecap="round"
        fill="transparent"
      />
    </svg>
    <span class="hf-knob__value">{{ modelValue }}</span>
  </div>
</template>
