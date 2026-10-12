<script setup lang="ts">
withDefaults(
  defineProps<{
    model?: Array<{ label?: string }>;
    activeStep?: number;
  }>(),
  {
    model: () => [],
    activeStep: 0,
  },
);
</script>

<template>
  <div class="rk-steps p-steps flex items-center justify-between w-full">
    <div
      v-for="(item, index) in model"
      :key="index"
      class="rk-step p-step flex-1 flex flex-col items-center relative"
    >
      <div
        :class="[
          'w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm mb-1',
          index <= activeStep
            ? 'bg-emerald-600 text-white'
            : 'bg-gray-200 dark:bg-gray-700 text-gray-600',
        ]"
      >
        {{ index + 1 }}
      </div>
      <span class="text-xs font-medium text-center text-gray-700 dark:text-gray-300">{{
        item.label
      }}</span>
    </div>
  </div>
</template>
