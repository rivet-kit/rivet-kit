<script setup lang="ts">
import type { BaseAvatarProps } from "@rivet-kit/core";

defineProps<BaseAvatarProps>();
</script>

<template>
  <div class="hf-avatar">
    {{ label?.slice(0, 2).toUpperCase() ?? "HF" }}
  </div>
</template>
