<script setup lang="ts">
/**
 * Slider — range/value input, styled with native <input type="range">.
 *
 * Two modes selected by `range`:
 * - Single value (default): `modelValue` is a `number`, one thumb.
 * - Range (`range="true"`): `modelValue` is a `[number, number]` tuple
 *   (min thumb, max thumb), rendered as two overlapping range inputs — the
 *   standard approach for a dual-thumb slider without a native two-handle
 *   input element. Each thumb clamps to stay on its own side of the other.
 *
 * Props:
 * - `modelValue` (number | [number, number]) — current value(s).
 * - `min`/`max` (number, default 0/100) — bounds.
 * - `step` (number, default 1).
 * - `range` (boolean, default false) — switches to dual-thumb mode.
 *
 * Emits: `update:modelValue` with the same shape as `modelValue`.
 * Slots: none.
 */
import type { BaseSliderProps } from "@rivet-kit/core";

export interface SliderProps extends BaseSliderProps {
  modelValue: number | [number, number];
}

const props = withDefaults(defineProps<SliderProps>(), {
  min: 0,
  max: 100,
  step: 1,
});

const emit = defineEmits<{
  "update:modelValue": [value: number | [number, number]];
}>();

function singleValue(): number {
  return typeof props.modelValue === "number" ? props.modelValue : props.min;
}

function rangeValue(): [number, number] {
  return Array.isArray(props.modelValue) ? props.modelValue : [props.min, props.max];
}

function onSingleInput(event: Event) {
  emit("update:modelValue", Number((event.target as HTMLInputElement).value));
}

function onRangeMinInput(event: Event) {
  const [, hi] = rangeValue();
  const next = Math.min(Number((event.target as HTMLInputElement).value), hi);
  emit("update:modelValue", [next, hi]);
}

function onRangeMaxInput(event: Event) {
  const [lo] = rangeValue();
  const next = Math.max(Number((event.target as HTMLInputElement).value), lo);
  emit("update:modelValue", [lo, next]);
}
</script>

<template>
  <div v-if="!range" class="hf-slider-container">
    <input
      type="range"
      role="slider"
      :aria-valuenow="singleValue()"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :min="min"
      :max="max"
      :step="step"
      :value="singleValue()"
      class="hf-slider"
      @input="onSingleInput"
      @keydown.home.prevent="emit('update:modelValue', min)"
      @keydown.end.prevent="emit('update:modelValue', max)"
    />
  </div>
  <div v-else class="hf-slider-container">
    <input
      type="range"
      role="slider"
      :aria-valuenow="rangeValue()[0]"
      :aria-valuemin="min"
      :aria-valuemax="rangeValue()[1]"
      :min="min"
      :max="max"
      :step="step"
      :value="rangeValue()[0]"
      class="hf-slider hf-slider--range-lo"
      @input="onRangeMinInput"
    />
    <input
      type="range"
      role="slider"
      :aria-valuenow="rangeValue()[1]"
      :aria-valuemin="rangeValue()[0]"
      :aria-valuemax="max"
      :min="min"
      :max="max"
      :step="step"
      :value="rangeValue()[1]"
      class="hf-slider hf-slider--range-hi"
      @input="onRangeMaxInput"
    />
  </div>
</template>

