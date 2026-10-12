<script setup lang="ts">
withDefaults(
  defineProps<{
    severity?: "success" | "info" | "warn" | "error" | "secondary" | "contrast" | string;
    text?: string;
    closable?: boolean;
    icon?: string;
  }>(),
  {
    severity: "info",
    text: "",
    closable: false,
    icon: "",
  },
);
</script>

<template>
  <div :class="['hf-message rk-message p-message', `hf-message--${severity ?? 'info'}`]">
    <slot>{{ text }}</slot>
  </div>
</template>

<style scoped>
@layer properties, theme, base, components, utilities;

@layer components {
  :where(.hf-message) {
    padding: 0.9rem 1.1rem;
    border-radius: 0.9rem;
    font-size: 0.88rem;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  :where(.hf-message--success) {
    background: rgba(34, 197, 94, 0.12);
    color: #166534;
  }

  :where(.hf-message--info) {
    background: rgba(59, 130, 246, 0.12);
    color: #1d4ed8;
  }

  :where(.hf-message--warn) {
    background: rgba(245, 158, 11, 0.12);
    color: #a16207;
  }

  :where(.hf-message--error),
  :where(.hf-message--danger) {
    background: rgba(239, 68, 68, 0.12);
    color: #b91c1c;
  }

  :where(.hf-message--secondary) {
    background: rgba(100, 116, 139, 0.12);
    color: #475569;
  }

  :where(.hf-message--contrast) {
    background: rgba(15, 23, 42, 0.12);
    color: #0f172a;
  }
}
</style>
