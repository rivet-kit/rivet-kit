<script setup lang="ts">
withDefaults(
  defineProps<{
    shape?: "rectangle" | "circle";
    size?: string;
    width?: string;
    height?: string;
    borderRadius?: string;
  }>(),
  {
    shape: "rectangle",
    size: undefined,
    width: "100%",
    height: "1rem",
    borderRadius: undefined,
  },
);
</script>

<template>
  <div
    class="rk-skeleton p-skeleton bg-gray-200 dark:bg-gray-700 animate-pulse"
    :class="shape === 'circle' ? 'rounded-full' : 'rounded'"
    :style="{
      width: size ?? width,
      height: size ?? height,
      borderRadius: borderRadius,
    }"
  />
</template>
