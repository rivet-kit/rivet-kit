<script setup lang="ts">
import { computed } from "vue";
import type { BaseDividerProps } from "@rivet-kit/core";

export type DividerProps = BaseDividerProps;

const props = withDefaults(defineProps<DividerProps>(), {
  layout: "horizontal",
  type: "solid",
  align: "left",
});

const layoutClass = computed(() => `hf-divider--${props.layout}`);
const typeClass = computed(() => `hf-divider--${props.type}`);
const alignClass = computed(() => `hf-divider--align-${props.align}`);
</script>

<template>
  <div
    :class="[
      'hf-divider rk-divider',
      layoutClass,
      typeClass,
      alignClass,
    ]"
    role="separator"
  >
    <div v-if="$slots.default" class="hf-divider__content">
      <slot />
    </div>
  </div>
</template>
