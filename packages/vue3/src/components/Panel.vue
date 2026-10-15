<script setup lang="ts">
import { ref } from "vue";
import type { BasePanelProps } from "@rivet-kit/core";

export interface PanelProps extends BasePanelProps {
  header?: string;
}

const props = withDefaults(defineProps<PanelProps>(), {
  header: "",
  toggleable: false,
  collapsed: false,
});

const isCollapsed = ref(props.collapsed);
function toggle() {
  if (props.toggleable) {
    isCollapsed.value = !isCollapsed.value;
  }
}
</script>

<template>
  <div
    class="rk-panel p-panel border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-900"
  >
    <div
      v-if="header || $slots.header"
      :class="[
        'rk-panel__header p-panel-header px-4 py-3 border-b border-gray-200 dark:border-gray-700 font-semibold flex items-center justify-between',
        toggleable ? 'cursor-pointer' : '',
      ]"
      @click="toggle"
    >
      <slot name="header">{{ header }}</slot>
      <button v-if="toggleable" type="button" class="text-sm text-gray-500">
        {{ isCollapsed ? "+" : "-" }}
      </button>
    </div>
    <div v-if="!isCollapsed" class="rk-panel__content p-panel-content p-4">
      <slot />
    </div>
  </div>
</template>
