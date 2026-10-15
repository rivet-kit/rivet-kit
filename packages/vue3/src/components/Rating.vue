<script setup lang="ts">
import type { BaseRatingProps } from "@rivet-kit/core";

export interface RatingProps extends BaseRatingProps {
  modelValue?: number;
}

const props = withDefaults(defineProps<RatingProps>(), {
  modelValue: 0,
  stars: 5,
  readonly: false,
  cancel: false,
});

const emit = defineEmits<{
  "update:modelValue": [value: number];
}>();

function setRating(val: number) {
  if (!props.readonly) {
    emit("update:modelValue", val);
  }
}

function handleKeyDown(e: KeyboardEvent) {
  if (props.readonly) return;
  const current = props.modelValue ?? 0;

  if (e.key === "ArrowRight" || e.key === "ArrowUp") {
    e.preventDefault();
    setRating(Math.min(props.stars, current + 1));
  } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
    e.preventDefault();
    setRating(Math.max(0, current - 1));
  } else if (e.key === "Home") {
    e.preventDefault();
    setRating(0);
  } else if (e.key === "End") {
    e.preventDefault();
    setRating(props.stars);
  }
}
</script>

<template>
  <div
    role="slider"
    aria-label="Rating"
    :aria-valuenow="modelValue ?? 0"
    :aria-valuemin="0"
    :aria-valuemax="stars"
    :aria-disabled="readonly"
    :tabindex="readonly ? -1 : 0"
    class="rk-rating p-rating inline-flex items-center gap-1 outline-none focus:ring-2 focus:ring-emerald-500 rounded-lg"
    @keydown="handleKeyDown"
  >
    <button
      v-for="star in stars"
      :key="star"
      type="button"
      tabindex="-1"
      :disabled="readonly"
      :aria-label="`${star} of ${stars} stars`"
      :class="[
        'text-lg cursor-pointer transition-colors border-none bg-transparent',
        star <= (modelValue ?? 0) ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600',
        readonly ? 'cursor-default' : 'hover:scale-110',
      ]"
      @click="setRating(star)"
    >
      ★
    </button>
  </div>
</template>
