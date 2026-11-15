<script setup lang="ts">
import { computed } from "vue";
import type { BaseBadgeProps } from "@rivet-kit/core";

const props = withDefaults(defineProps<BaseBadgeProps>(), {
  value: "",
  severity: "info",
  size: undefined,
  dot: false,
  pill: false,
});

const sizeClass = computed(() => (props.size ? `hf-badge--${props.size}` : ""));
const severityClass = computed(() => (props.severity ? `hf-badge--${props.severity}` : ""));
const dotClass = computed(() => (props.dot ? "hf-badge--dot" : ""));
const pillClass = computed(() => (props.pill ? "hf-badge--pill" : ""));
</script>

<template>
  <span :class="['hf-badge rk-badge', sizeClass, severityClass, dotClass, pillClass]">
    <template v-if="!dot">
      <slot>{{ value }}</slot>
    </template>
  </span>
</template>

