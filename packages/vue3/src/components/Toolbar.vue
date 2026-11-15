<script setup lang="ts">
import type { BaseToolbarProps } from "@rivet-kit/core";

export type ToolbarProps = BaseToolbarProps;

defineProps<ToolbarProps>();
</script>

<template>
  <div class="hf-toolbar rk-toolbar" role="toolbar">
    <div class="hf-toolbar__start rk-toolbar__start">
      <slot name="start" />
      <slot />
    </div>
    <div v-if="$slots.center" class="hf-toolbar__center rk-toolbar__center">
      <slot name="center" />
    </div>
    <div v-if="$slots.end" class="hf-toolbar__end rk-toolbar__end">
      <slot name="end" />
    </div>
  </div>
</template>
