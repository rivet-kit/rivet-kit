<script setup lang="ts">
defineProps<{ label?: string }>();
</script>

<template>
  <div class="hf-avatar">
    {{ label?.slice(0, 2).toUpperCase() ?? "HF" }}
  </div>
</template>
