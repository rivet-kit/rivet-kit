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
  <div :class="['hf-panel rk-panel', { 'hf-panel--toggleable': toggleable }]">
    <div
      v-if="header || $slots.header"
      class="hf-panel__header rk-panel__header"
      @click="toggle"
    >
      <slot name="header">{{ header }}</slot>
      <button v-if="toggleable" type="button" class="hf-panel__toggle rk-panel__toggle">
        {{ isCollapsed ? "+" : "-" }}
      </button>
    </div>
    <div v-if="!isCollapsed" class="hf-panel__content rk-panel__content">
      <slot />
    </div>
  </div>
</template>
