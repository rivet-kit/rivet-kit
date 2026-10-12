<script setup lang="ts">
withDefaults(
  defineProps<{
    value?: number;
    mode?: "determinate" | "indeterminate";
    showValue?: boolean;
  }>(),
  {
    value: 0,
    mode: "determinate",
    showValue: true,
  },
);
</script>

<template>
  <div
    class="rk-progressbar p-progressbar w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden relative"
    role="progressbar"
    :aria-valuenow="value"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <div
      v-if="mode === 'determinate'"
      class="bg-emerald-600 h-full transition-all duration-300 flex items-center justify-center text-[10px] text-white font-bold"
      :style="{ width: `${Math.min(Math.max(value, 0), 100)}%` }"
    >
      <span v-if="showValue">{{ value }}%</span>
    </div>
    <div v-else class="bg-emerald-600 h-full w-1/3 animate-pulse" />
  </div>
</template>
