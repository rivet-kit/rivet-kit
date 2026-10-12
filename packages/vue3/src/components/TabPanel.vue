<script setup lang="ts">
import { computed, inject } from "vue";
import { tabKey, type TabValue } from "./tabContext";

const props = defineProps<{
  value: TabValue;
}>();

const tabsContext = inject(tabKey);
const isActive = computed(() => tabsContext?.activeTab.value === props.value);
</script>

<template>
  <div v-show="isActive" role="tabpanel" class="rk-tabpanel p-tabpanel">
    <slot />
  </div>
</template>
