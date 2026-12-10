<script setup lang="ts">
import { computed } from "vue";
import type { BaseSliderProps } from "@rivet-kit/core";

export interface SliderProps extends BaseSliderProps {
  modelValue: number | [number, number];
}

const props = withDefaults(defineProps<SliderProps>(), {
  min: 0,
  max: 100,
  step: 1,
  range: false,
  disabled: false,
  ariaLabel: undefined,
  ariaValueText: undefined,
  minAriaLabel: "Minimum",
  maxAriaLabel: "Maximum",
  minAriaValueText: undefined,
  maxAriaValueText: undefined,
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

const rangeTrackStyle = computed(() => {
  const [lo, hi] = rangeValue();
  const span = props.max - props.min;
  const loPct = span > 0 ? Math.max(0, Math.min(100, ((lo - props.min) / span) * 100)) : 0;
  const hiPct = span > 0 ? Math.max(0, Math.min(100, ((hi - props.min) / span) * 100)) : 100;
  return {
    "--hf-slider-lo": `${loPct}%`,
    "--hf-slider-hi": `${hiPct}%`,
  };
});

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
  <div v-if="!range" class="hf-slider-container rk-slider-container">
    <input
      type="range"
      role="slider"
      :aria-valuenow="singleValue()"
      :aria-label="ariaLabel"
      :aria-valuetext="ariaValueText"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      :value="singleValue()"
      class="hf-slider rk-slider"
      @input="onSingleInput"
      @keydown.home.prevent="emit('update:modelValue', min)"
      @keydown.end.prevent="emit('update:modelValue', max)"
    />
  </div>
  <div v-else class="hf-slider-container rk-slider-container" :style="rangeTrackStyle">
    <div class="hf-slider__track rk-slider__track" aria-hidden="true">
      <div class="hf-slider__range rk-slider__range" />
    </div>
    <input
      type="range"
      :aria-label="minAriaLabel"
      :aria-valuetext="minAriaValueText"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      :value="rangeValue()[0]"
      class="hf-slider rk-slider hf-slider--range-lo rk-slider--range-lo"
      @input="onRangeMinInput"
    />
    <input
      type="range"
      :aria-label="maxAriaLabel"
      :aria-valuetext="maxAriaValueText"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      :value="rangeValue()[1]"
      class="hf-slider rk-slider hf-slider--range-hi rk-slider--range-hi"
      @input="onRangeMaxInput"
    />
  </div>
</template>
