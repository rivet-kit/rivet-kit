<script setup lang="ts">
import { computed } from "vue";
import type { BaseTagProps } from "@rivet-kit/core";

const props = defineProps<BaseTagProps>();

const severityClass = computed(() => `hf-tag--${props.severity ?? "info"}`);
</script>

<template>
  <span :class="['hf-tag', severityClass]">
    {{ value ?? "" }}
  </span>
</template>

<style scoped>
/* @layer components + :where() — see Button.vue's own comment for why this
   is required (Tailwind v4 layer ordering + Vue scoped-style specificity),
   the same reasoning applies verbatim here. */
@layer properties, theme, base, components, utilities;

@layer components {
  :where(.hf-tag) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 1.75rem;
    padding: 0.28rem 0.62rem;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    white-space: nowrap;
  }

  :where(.hf-tag--success) {
    background: rgba(34, 197, 94, 0.12);
    color: #166534;
  }

  :where(.hf-tag--info) {
    background: rgba(59, 130, 246, 0.12);
    color: #1d4ed8;
  }

  :where(.hf-tag--warn) {
    background: rgba(245, 158, 11, 0.12);
    color: #a16207;
  }

  :where(.hf-tag--danger) {
    background: rgba(239, 68, 68, 0.12);
    color: #b91c1c;
  }

  :where(.hf-tag--secondary) {
    background: rgba(23, 49, 36, 0.06);
    color: var(--color-text-soft, #355645);
  }
}
</style>
