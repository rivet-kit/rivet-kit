<script setup lang="ts">
import { computed, inject } from "vue";
import { tabKey, type TabValue } from "./tabContext";

const props = defineProps<{
  value: TabValue;
  disabled?: boolean;
}>();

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
    type="button"
    role="tab"
    :aria-selected="isActive"
    :disabled="disabled"
    :class="[
      'rk-tab p-tab px-4 py-2 font-medium text-sm border-b-2 transition-colors cursor-pointer',
      isActive
        ? 'border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400 font-semibold'
        : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200',
      disabled ? 'opacity-50 cursor-not-allowed' : '',
    ]"
    @click="handleClick"
  >
    <slot />
  </button>
</template>
