<script setup lang="ts">
import type { BaseImageProps } from "@rivet-kit/core";

export type ImageProps = BaseImageProps;

defineProps<ImageProps>();
</script>

<template>
  <span class="rk-image p-image inline-block">
    <img
      :src="src"
      :alt="alt ?? ''"
      :width="width"
      :height="height"
      class="rounded object-cover max-w-full"
    />
  </span>
</template>
