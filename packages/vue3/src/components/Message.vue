<script setup lang="ts">
import { computed } from "vue";
import type { BaseMessageProps } from "@rivet-kit/core";

export interface MessageProps extends BaseMessageProps {
  text?: string;
}

const props = withDefaults(defineProps<MessageProps>(), {
  severity: "info",
  text: "",
  closable: false,
  icon: "",
});

const severityClass = computed(() => `hf-message--${props.severity ?? "info"}`);
</script>

<template>
  <div :class="['hf-message rk-message', severityClass]">
    <slot>{{ text }}</slot>
  </div>
</template>

