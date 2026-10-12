<script setup lang="ts">
withDefaults(
  defineProps<{
    value?: Array<Record<string, unknown>>;
    align?: "left" | "right" | "alternate" | "top" | "bottom";
    layout?: "vertical" | "horizontal";
  }>(),
  {
    value: () => [],
    align: "left",
    layout: "vertical",
  },
);
</script>

<template>
  <div
    :class="[
      'rk-timeline p-timeline flex',
      layout === 'horizontal' ? 'flex-row items-center gap-4' : 'flex-col gap-6',
    ]"
  >
    <div
      v-for="(item, index) in value"
      :key="index"
      class="rk-timeline__event p-timeline-event flex gap-4 relative"
    >
      <div class="rk-timeline__marker p-timeline-event-marker flex flex-col items-center">
        <slot name="marker" :item="item" :index="index">
          <div
            class="w-3 h-3 rounded-full bg-emerald-600 ring-4 ring-emerald-100 dark:ring-emerald-950 mt-1"
          />
        </slot>
        <div
          v-if="index < value.length - 1 && layout === 'vertical'"
          class="w-0.5 flex-1 bg-gray-200 dark:bg-gray-700 my-1"
        />
      </div>
      <div class="rk-timeline__content p-timeline-event-content pb-4 flex-1">
        <slot name="content" :item="item" :index="index">
          <p class="font-medium">{{ item.status ?? item.title }}</p>
          <p v-if="item.date" class="text-xs text-gray-500">{{ item.date }}</p>
          <p v-if="item.description" class="text-sm mt-1 text-gray-600 dark:text-gray-400">
            {{ item.description }}
          </p>
        </slot>
      </div>
    </div>
  </div>
</template>
