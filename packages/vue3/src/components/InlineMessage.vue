<script setup lang="ts">
import type { BaseInlineMessageProps } from "@rivet-kit/core";

export interface InlineMessageProps extends BaseInlineMessageProps {
  text?: string;
}

withDefaults(defineProps<InlineMessageProps>(), {
  severity: "info",
  text: "",
});
</script>

<template>
  <span
    :class="[
      'rk-inlinemessage p-inlinemessage inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium',
      severity === 'success'
        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
        : severity === 'warn'
          ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
          : severity === 'error' || severity === 'danger'
            ? 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
            : severity === 'secondary'
              ? 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
              : severity === 'contrast'
                ? 'bg-gray-900 text-white dark:bg-white dark:text-black'
                : 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
    ]"
  >
    <slot>{{ text }}</slot>
  </span>
</template>
