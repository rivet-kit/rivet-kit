<script setup lang="ts">
import type { BaseFloatLabelProps } from "@rivet-kit/core";

export type FloatLabelProps = BaseFloatLabelProps;

defineProps<FloatLabelProps>();
</script>

<template>
  <div class="rk-floatlabel p-floatlabel relative block">
    <slot />
  </div>
</template>
