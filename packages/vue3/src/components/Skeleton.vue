<script setup lang="ts">
import { computed } from "vue";
import type { BaseSkeletonProps } from "@rivet-kit/core";

export type SkeletonProps = BaseSkeletonProps;

const props = withDefaults(defineProps<SkeletonProps>(), {
  shape: "rectangle",
  size: undefined,
  width: "100%",
  height: "1rem",
  borderRadius: undefined,
});

const isCircle = computed(() => props.shape === "circle");
</script>

<template>
  <div
    :class="['hf-skeleton rk-skeleton', { 'hf-skeleton--circle': isCircle }]"
    :style="{
      width: size ?? width,
      height: size ?? height,
      borderRadius: borderRadius,
    }"
  />
</template>
