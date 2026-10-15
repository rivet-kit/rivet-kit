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
  <div v-if="!range" class="relative h-5 flex items-center">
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
      class="hf-slider w-full"
      @input="onSingleInput"
      @keydown.home.prevent="emit('update:modelValue', min)"
      @keydown.end.prevent="emit('update:modelValue', max)"
    />
  </div>
  <div v-else class="relative h-5 flex items-center">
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
      class="hf-slider hf-slider--range-lo absolute w-full"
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
      class="hf-slider hf-slider--range-hi absolute w-full"
      @input="onRangeMaxInput"
    />
  </div>
</template>

<style scoped>
/* @layer components + :where() — see Button.vue's own comment for why this
   is required (Tailwind v4 layer ordering + Vue scoped-style specificity),
   the same reasoning applies verbatim here. Pseudo-elements (::-webkit-*,
   ::-moz-*) can't appear inside a :where() argument, so only the class part
   of each selector is wrapped; the pseudo-element trails outside it. */
@layer properties, theme, base, components, utilities;

@layer components {
  :where(.hf-slider) {
    appearance: none;
    height: 4px;
    border-radius: 999px;
    background: var(--color-border-default, rgba(23, 49, 36, 0.14));
    outline: none;
    pointer-events: auto;
  }

  :where(.hf-slider)::-webkit-slider-thumb {
    appearance: none;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--hf-brand, #2a6b3c);
    cursor: pointer;
    border: 2px solid var(--color-surface, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  }

  :where(.hf-slider)::-moz-range-thumb {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--hf-brand, #2a6b3c);
    cursor: pointer;
    border: 2px solid var(--color-surface, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  }

  /* Dual-thumb range mode: two overlapping transparent-track inputs. The
   input itself ignores pointer events (so a click on the shared track
   doesn't get stolen by whichever input happens to be on top of the DOM
   stack) while each thumb re-enables pointer events on itself — the
   standard technique for an independently-draggable dual-range slider
   built from two native <input type="range"> elements. */
  :where(.hf-slider--range-lo),
  :where(.hf-slider--range-hi) {
    background: transparent;
    pointer-events: none;
  }

  :where(.hf-slider--range-lo)::-webkit-slider-runnable-track,
  :where(.hf-slider--range-hi)::-webkit-slider-runnable-track {
    background: transparent;
  }

  :where(.hf-slider--range-lo)::-webkit-slider-thumb,
  :where(.hf-slider--range-hi)::-webkit-slider-thumb {
    pointer-events: auto;
  }

  :where(.hf-slider--range-lo)::-moz-range-thumb,
  :where(.hf-slider--range-hi)::-moz-range-thumb {
    pointer-events: auto;
  }
}
</style>
