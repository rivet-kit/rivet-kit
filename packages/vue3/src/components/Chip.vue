<script setup lang="ts">
defineProps<{
  label?: string;
  icon?: string;
  image?: string;
  removable?: boolean;
}>();

const emit = defineEmits<{
  remove: [event: Event];
}>();
</script>

<template>
  <div
    class="rk-chip p-chip hf-chip inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-full text-xs font-medium"
  >
    <img v-if="image" :src="image" class="w-4 h-4 rounded-full" alt="" />
    <i v-else-if="icon" :class="icon" />
    <span
      ><slot>{{ label }}</slot></span
    >
    <button
      v-if="removable"
      type="button"
      class="hover:text-red-500 ml-0.5 cursor-pointer"
      @click="emit('remove', $event)"
    >
      ×
    </button>
  </div>
</template>
