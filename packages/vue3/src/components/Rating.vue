<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue?: number;
    stars?: number;
    readonly?: boolean;
    cancel?: boolean;
  }>(),
  {
    modelValue: 0,
    stars: 5,
    readonly: false,
    cancel: false,
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: number];
}>();

function setRating(val: number) {
  if (!props.readonly) {
    emit("update:modelValue", val);
  }
}
</script>

<template>
  <div class="rk-rating p-rating inline-flex items-center gap-1">
    <button
      v-for="star in stars"
      :key="star"
      type="button"
      :disabled="readonly"
      :class="[
        'text-lg cursor-pointer transition-colors',
        star <= (modelValue ?? 0) ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600',
        readonly ? 'cursor-default' : 'hover:scale-110',
      ]"
      @click="setRating(star)"
    >
      ★
    </button>
  </div>
</template>
