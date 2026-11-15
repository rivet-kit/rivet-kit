<script setup lang="ts">
import { computed, inject } from "vue";
import type { BaseTabProps } from "@rivet-kit/core";
import { tabKey } from "./tabContext";

export type TabProps = BaseTabProps;

const props = defineProps<TabProps>();

const tabsContext = inject(tabKey);
const isActive = computed(() => tabsContext?.activeTab.value === props.value);

function handleClick() {
  if (!props.disabled && tabsContext) {
    tabsContext.selectTab(props.value);
  }
}
</script>

<template>
  <button
    :id="`tab-${value}`"
    type="button"
    role="tab"
    :aria-selected="isActive"
    :aria-controls="`tabpanel-${value}`"
    :tabindex="isActive ? 0 : -1"
    :disabled="disabled"
    :class="[
      'hf-tabs__tab rk-tab',
      {
        'hf-tabs__tab--active': isActive,
        'hf-tabs__tab--disabled': disabled,
      },
    ]"
    @click="handleClick"
  >
    <slot />
  </button>
</template>
