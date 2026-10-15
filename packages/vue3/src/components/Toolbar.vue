<script setup lang="ts">
import type { BaseToolbarProps } from "@rivet-kit/core";

export type ToolbarProps = BaseToolbarProps;

defineProps<ToolbarProps>();
</script>

<template>
  <div
    class="rk-toolbar p-toolbar flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg"
  >
    <div class="rk-toolbar__start p-toolbar-group-start flex items-center gap-2">
      <slot name="start" />
      <slot />
    </div>
    <div
      v-if="$slots.center"
      class="rk-toolbar__center p-toolbar-group-center flex items-center gap-2"
    >
      <slot name="center" />
    </div>
    <div v-if="$slots.end" class="rk-toolbar__end p-toolbar-group-end flex items-center gap-2">
      <slot name="end" />
    </div>
  </div>
</template>
