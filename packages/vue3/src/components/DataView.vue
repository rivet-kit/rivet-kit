<script setup lang="ts">
withDefaults(
  defineProps<{
    value?: Array<Record<string, unknown>>;
    layout?: "list" | "grid";
  }>(),
  {
    value: () => [],
    layout: "list",
  },
);
</script>

<template>
  <div class="rk-dataview p-dataview">
    <div v-if="layout === 'grid'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <slot name="grid" :items="value">
        <div v-for="(item, i) in value" :key="i">
          <slot name="item" :data="item">{{ item }}</slot>
        </div>
      </slot>
    </div>
    <div v-else class="flex flex-col gap-4">
      <slot name="list" :items="value">
        <div v-for="(item, i) in value" :key="i">
          <slot name="item" :data="item">{{ item }}</slot>
        </div>
      </slot>
    </div>
  </div>
</template>
