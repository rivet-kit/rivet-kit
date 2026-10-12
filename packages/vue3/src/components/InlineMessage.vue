<script setup lang="ts">
withDefaults(
  defineProps<{
    severity?: 'info' | 'success' | 'warn' | 'error' | 'danger'
  }>(),
  {
    severity: 'info',
  },
)
</script>

<template>
  <span
    :class="[
      'rk-inlinemessage p-inlinemessage inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium',
      severity === 'success' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' :
      severity === 'warn' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300' :
      (severity === 'error' || severity === 'danger') ? 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300' :
      'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
    ]"
  >
    <slot />
  </span>
</template>
