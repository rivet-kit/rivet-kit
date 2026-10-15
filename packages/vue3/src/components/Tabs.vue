<script setup lang="ts">
import { computed, provide, ref, watch } from "vue";
import type { BaseTabsProps } from "@rivet-kit/core";
import { tabKey, type TabValue } from "./tabContext";

const props = withDefaults(defineProps<BaseTabsProps>(), {
  value: undefined,
  modelValue: undefined,
  defaultValue: undefined,
});

const emit = defineEmits<{
  "update:value": [value: TabValue];
  "update:modelValue": [value: TabValue];
}>();

const activeTab = ref<TabValue>(props.modelValue ?? props.value ?? props.defaultValue ?? "");

watch(
  () => props.modelValue ?? props.value,
  (val) => {
    if (val !== undefined) {
      activeTab.value = val;
    }
  },
);

function selectTab(val: TabValue) {
  activeTab.value = val;
  emit("update:value", val);
  emit("update:modelValue", val);
}

provide(tabKey, {
  activeTab: computed(() => activeTab.value),
  selectTab,
});
</script>

<template>
  <div class="rk-tabs p-tabs hf-tabs">
    <slot />
  </div>
</template>
