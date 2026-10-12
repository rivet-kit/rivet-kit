<script setup lang="ts">
defineProps<{
  severity?: 'success' | 'info' | 'warn' | 'error'
  text?: string
}>()
</script>

<template>
  <div :class="['hf-message', `hf-message--${severity ?? 'info'}`]">
    <slot>{{ text }}</slot>
  </div>
</template>
