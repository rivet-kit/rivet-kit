<script setup lang="ts">
import { computed } from "vue";
import type { BaseTimelineProps } from "@rivet-kit/core";

const props = withDefaults(defineProps<BaseTimelineProps>(), {
  value: () => [],
  align: "left",
  layout: "vertical",
});

const layoutClass = computed(() =>
  props.layout === "horizontal" ? "hf-timeline--horizontal" : "hf-timeline--vertical",
);
</script>

<template>
  <div :class="['hf-timeline rk-timeline', layoutClass]">
    <div v-for="(item, index) in value" :key="index" class="hf-timeline__event rk-timeline__event">
      <div class="hf-timeline__marker rk-timeline__marker">
        <slot name="marker" :item="item" :index="index">
          <span class="hf-timeline__marker-dot rk-timeline__marker-dot" />
        </slot>
        <span
          v-if="index < value.length - 1 && layout === 'vertical'"
          class="hf-timeline__connector rk-timeline__connector"
        />
      </div>
      <div class="hf-timeline__content rk-timeline__content">
        <slot name="content" :item="item" :index="index">
          <p class="hf-timeline__status rk-timeline__status">{{ item.status ?? item.title }}</p>
          <p v-if="item.date" class="hf-timeline__date rk-timeline__date">{{ item.date }}</p>
          <p v-if="item.description" class="hf-timeline__desc rk-timeline__desc">
            {{ item.description }}
          </p>
        </slot>
      </div>
    </div>
  </div>
</template>
