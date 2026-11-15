<script setup lang="ts">
import type { BaseFloatLabelProps } from "@rivet-kit/core";

export type FloatLabelProps = BaseFloatLabelProps;

defineProps<FloatLabelProps>();
</script>

<template>
  <div class="hf-floatlabel rk-floatlabel">
    <slot />
  </div>
</template>
