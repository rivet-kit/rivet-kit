<script setup lang="ts">
import type { BaseTabPanelsProps } from "@rivet-kit/core";

export type TabPanelsProps = BaseTabPanelsProps;

defineProps<TabPanelsProps>();
</script>

<template>
  <div class="rk-tabpanels p-tabpanels pt-4">
    <slot />
  </div>
</template>
