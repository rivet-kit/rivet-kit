<script setup lang="ts">
import { computed } from "vue";
import type { BaseDataViewProps } from "@rivet-kit/core";

const props = withDefaults(defineProps<BaseDataViewProps>(), {
  value: () => [],
  layout: "list",
});

const layoutClass = computed(() =>
  props.layout === "grid" ? "hf-dataview--grid" : "hf-dataview--list",
);
</script>

<template>
  <div :class="['hf-dataview rk-dataview', layoutClass]">
    <slot v-if="layout === 'grid'" name="grid" :items="value">
      <div v-for="(item, i) in value" :key="i" class="hf-dataview__item">
        <slot name="item" :data="item">{{ item }}</slot>
      </div>
    </slot>
    <slot v-else name="list" :items="value">
      <div v-for="(item, i) in value" :key="i" class="hf-dataview__item">
        <slot name="item" :data="item">{{ item }}</slot>
      </div>
    </slot>
  </div>
</template>
