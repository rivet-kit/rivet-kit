<script setup lang="ts">
import { computed } from "vue";
import { toastStore } from "../compat";

type ToastSeverity = "success" | "info" | "warn" | "error";

const messages = computed(() => toastStore.value);

function severityClass(severity: ToastSeverity) {
  return `hf-toast--${severity}`;
}
</script>

<template>
  <div class="hf-toast-container" aria-live="polite" aria-atomic="true">
    <div
      v-for="message in messages"
      :key="message.id"
      :class="['hf-toast', severityClass(message.severity)]"
    >
      <strong v-if="message.summary">{{ message.summary }}</strong>
      <div v-if="message.detail">{{ message.detail }}</div>
    </div>
  </div>
</template>
