<script setup lang="ts">
defineProps<{
  visible?: boolean;
  header?: string;
  modal?: boolean;
}>();

const emit = defineEmits<{ "update:visible": [value: boolean] }>();
</script>

<template>
  <div v-if="visible" class="hf-dialog" role="dialog" aria-modal="true">
    <div class="hf-dialog__backdrop" @click="emit('update:visible', false)" />
    <div class="hf-dialog__panel">
      <div v-if="header" class="hf-dialog__header">{{ header }}</div>
      <div class="hf-dialog__content">
        <slot />
      </div>
      <div v-if="$slots.footer" class="hf-dialog__footer">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>
