<script setup lang="ts">
withDefaults(
  defineProps<{
    layout?: "horizontal" | "vertical";
    type?: "solid" | "dashed" | "dotted";
    align?: "left" | "center" | "right";
  }>(),
  {
    layout: "horizontal",
    type: "solid",
    align: "left",
  },
);
</script>

<template>
  <div
    :class="[
      'rk-divider p-divider flex items-center my-4',
      layout === 'vertical' ? 'flex-col mx-4 my-0 min-h-full border-l' : 'w-full border-t',
      type === 'dashed' ? 'border-dashed' : type === 'dotted' ? 'border-dotted' : 'border-solid',
      'border-gray-200 dark:border-gray-700',
      align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : 'justify-start',
    ]"
    role="separator"
  >
    <div v-if="$slots.default" class="bg-white dark:bg-gray-900 px-2 text-xs text-gray-500">
      <slot />
    </div>
  </div>
</template>
