<script setup lang="ts">
defineProps<{
  src?: string;
  alt?: string;
  width?: string | number;
  height?: string | number;
  preview?: boolean;
}>();
</script>

<template>
  <span class="rk-image p-image inline-block">
    <img
      :src="src"
      :alt="alt ?? ''"
      :width="width"
      :height="height"
      class="rounded object-cover max-w-full"
    />
  </span>
</template>
