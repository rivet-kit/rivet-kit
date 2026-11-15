<script setup lang="ts">
import { ref } from "vue";
import type { BaseFieldsetProps } from "@rivet-kit/core";

export interface FieldsetProps extends BaseFieldsetProps {
  legend?: string;
}

const props = withDefaults(defineProps<FieldsetProps>(), {
  legend: "",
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
  <fieldset :class="['hf-fieldset rk-fieldset', { 'hf-fieldset--toggleable': toggleable }]">
    <legend class="hf-fieldset__legend" @click="toggle">
      <slot name="legend">{{ legend }}</slot>
      <span v-if="toggleable" class="hf-fieldset__toggle">{{ isCollapsed ? "▼" : "▲" }}</span>
    </legend>
    <div v-if="!isCollapsed" class="hf-fieldset__content rk-fieldset__content">
      <slot />
    </div>
  </fieldset>
</template>
