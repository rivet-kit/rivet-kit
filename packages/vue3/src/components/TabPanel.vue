<script setup lang="ts">
import { computed, inject } from "vue";
import type { BaseTabPanelProps } from "@rivet-kit/core";
import { tabKey } from "./tabContext";

export type TabPanelProps = BaseTabPanelProps;

const props = defineProps<TabPanelProps>();

const tabsContext = inject(tabKey);
const isActive = computed(() => tabsContext?.activeTab.value === props.value);
</script>

<template>
  <div
    v-show="isActive"
    :id="`tabpanel-${value}`"
    role="tabpanel"
    :aria-labelledby="`tab-${value}`"
    tabindex="0"
    class="hf-tabs__panel rk-tabpanel"
  >
    <slot />
  </div>
</template>
