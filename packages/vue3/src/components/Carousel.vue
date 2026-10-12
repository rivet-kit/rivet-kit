<script setup lang="ts">
import { ref } from "vue";

const props = withDefaults(
  defineProps<{
    value?: unknown[];
    numVisible?: number;
    numScroll?: number;
    circular?: boolean;
    autoplayInterval?: number;
  }>(),
  {
    value: () => [],
    numVisible: 1,
    numScroll: 1,
    circular: false,
    autoplayInterval: 0,
  },
);

defineSlots<{
  default?: (props: Record<string, never>) => unknown;
  item?: (props: { data: unknown }) => unknown;
}>();

const currentIndex = ref(0);

function prev() {
  if (currentIndex.value > 0) {
    currentIndex.value -= 1;
  } else if (props.circular) {
    currentIndex.value = Math.max(0, props.value.length - props.numVisible);
  }
}

function next() {
  if (currentIndex.value + props.numVisible < props.value.length) {
    currentIndex.value += 1;
  } else if (props.circular) {
    currentIndex.value = 0;
  }
}
</script>

<template>
  <div class="rk-carousel p-carousel relative w-full overflow-hidden">
    <div class="flex items-center justify-between mb-2">
      <button
        type="button"
        class="px-2 py-1 bg-gray-100 rounded text-xs cursor-pointer"
        @click="prev"
      >
        ‹
      </button>
      <button
        type="button"
        class="px-2 py-1 bg-gray-100 rounded text-xs cursor-pointer"
        @click="next"
      >
        ›
      </button>
    </div>
    <div class="flex gap-4">
      <div
        v-for="(item, index) in value.slice(currentIndex, currentIndex + numVisible)"
        :key="index"
        class="flex-1"
      >
        <slot name="item" :data="item">
          {{ item }}
        </slot>
      </div>
    </div>
  </div>
</template>
