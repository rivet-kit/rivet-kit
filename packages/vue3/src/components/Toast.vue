<script setup lang="ts">
import { computed } from "vue";
import type { BaseToastProps } from "@rivet-kit/core";
import { toastStore, useToast, type ToastSeverity } from "../compat";

export interface ToastProps extends BaseToastProps {
  className?: string;
}

const props = withDefaults(defineProps<ToastProps>(), {
  position: "top-right",
  className: "",
});

const toast = useToast();
const messages = computed(() => toastStore.value);

function severityClass(severity: ToastSeverity) {
  return `hf-toast-item--${severity}`;
}
</script>

<template>
  <div
    v-if="messages.length > 0"
    :class="`hf-toast-container hf-toast-container--${props.position} ${props.className}`.trim()"
    aria-live="polite"
    aria-atomic="true"
  >
    <div
      v-for="message in messages"
      :key="message.id"
      :class="[
        'hf-toast',
        'hf-toast-item',
        severityClass(message.severity),
        `hf-toast--${message.severity}`,
      ]"
      role="alert"
      @mouseenter="toast.pause(message.id)"
      @mouseleave="toast.resume(message.id)"
    >
      <div class="hf-toast-content">
        <strong v-if="message.summary" class="hf-toast-title">{{ message.summary }}</strong>
        <div v-if="message.detail" class="hf-toast-detail">{{ message.detail }}</div>
      </div>
      <button
        type="button"
        aria-label="Close"
        class="hf-toast-close"
        @click="toast.remove(message.id)"
      >
        ×
      </button>
    </div>
  </div>
</template>
