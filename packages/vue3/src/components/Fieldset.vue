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
  <fieldset
    class="rk-fieldset p-fieldset border border-gray-200 dark:border-gray-700 rounded-lg p-4"
  >
    <legend
      :class="[
        'px-2 font-semibold text-sm text-gray-800 dark:text-gray-200',
        toggleable ? 'cursor-pointer select-none' : '',
      ]"
      @click="toggle"
    >
      <slot name="legend">{{ legend }}</slot>
    </legend>
    <div v-if="!isCollapsed" class="rk-fieldset__content p-fieldset-content pt-2">
      <slot />
    </div>
  </fieldset>
</template>
