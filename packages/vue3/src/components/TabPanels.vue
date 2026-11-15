<script setup lang="ts">
import type { BaseTabPanelsProps } from "@rivet-kit/core";

export type TabPanelsProps = BaseTabPanelsProps;

defineProps<TabPanelsProps>();
</script>

<template>
  <div class="hf-tabs__panels rk-tabpanels">
    <slot />
  </div>
</template>
