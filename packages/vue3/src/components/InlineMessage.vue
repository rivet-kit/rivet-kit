<script setup lang="ts">
import { computed } from "vue";
import type { BaseInlineMessageProps } from "@rivet-kit/core";

export interface InlineMessageProps extends BaseInlineMessageProps {
  text?: string;
}

const props = withDefaults(defineProps<InlineMessageProps>(), {
  severity: "info",
  text: "",
});

const severityClass = computed(() => `hf-inline-message--${props.severity ?? "info"}`);
</script>

<template>
  <span :class="['hf-inline-message rk-inline-message rk-inlinemessage', severityClass]">
    <slot>{{ text }}</slot>
  </span>
</template>
