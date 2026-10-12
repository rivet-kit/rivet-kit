<script setup lang="ts">
withDefaults(
  defineProps<{
    value?: string | number;
    severity?: "info" | "success" | "warn" | "danger" | "secondary" | "contrast" | string;
    size?: "small" | "large" | "xlarge";
  }>(),
  {
    value: "",
    severity: "info",
    size: undefined,
  },
);
</script>

<template>
  <span
    :class="[
      'rk-badge p-badge hf-badge inline-flex items-center justify-center font-bold rounded-full',
      size === 'large'
        ? 'min-w-7 h-7 text-sm px-2'
        : size === 'xlarge'
          ? 'min-w-8 h-8 text-base px-2.5'
          : 'min-w-5 h-5 text-xs px-1.5',
      severity === 'success'
        ? 'bg-emerald-600 text-white'
        : severity === 'warn'
          ? 'bg-amber-500 text-white'
          : severity === 'danger' || severity === 'error'
            ? 'bg-rose-600 text-white'
            : severity === 'secondary'
              ? 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-100'
              : severity === 'contrast'
                ? 'bg-black text-white dark:bg-white dark:text-black'
                : 'bg-blue-600 text-white',
    ]"
  >
    <slot>{{ value }}</slot>
  </span>
</template>
