<script setup lang="ts">
import { ref } from "vue";
import type { BaseCarouselProps } from "@rivet-kit/core";

export type CarouselProps<T = unknown> = BaseCarouselProps<T>;

const props = withDefaults(defineProps<CarouselProps>(), {
  value: () => [],
  numVisible: 1,
  numScroll: 1,
  circular: false,
  autoplayInterval: 0,
});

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
  <div class="hf-carousel rk-carousel">
    <button type="button" class="hf-carousel__prev" @click="prev">
      ‹
    </button>
    <div class="hf-carousel__content">
      <div class="hf-carousel__items">
        <div
          v-for="(item, index) in value.slice(currentIndex, currentIndex + numVisible)"
          :key="index"
          class="hf-carousel__item"
        >
          <slot name="item" :data="item">
            {{ item }}
          </slot>
        </div>
      </div>
    </div>
    <button type="button" class="hf-carousel__next" @click="next">
      ›
    </button>
  </div>
</template>
