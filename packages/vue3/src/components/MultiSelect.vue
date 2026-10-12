<script setup lang="ts">
import { computed, ref } from "vue";

const props = withDefaults(
  defineProps<{
    modelValue?: unknown;
    options?: unknown[];
    optionLabel?: string;
    optionValue?: string;
    placeholder?: string;
  }>(),
  {
    modelValue: () => [],
    options: () => [],
    optionLabel: "label",
    optionValue: "value",
    placeholder: "Select items",
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: unknown[]];
  "selection-changed": [value: unknown[]];
}>();

const isOpen = ref(false);

function isSelected(val: unknown): boolean {
  return Array.isArray(props.modelValue) ? props.modelValue.includes(val) : false;
}

function toggleItem(val: unknown) {
  const current = Array.isArray(props.modelValue) ? [...props.modelValue] : [];
  const idx = current.indexOf(val);
  if (idx > -1) {
    current.splice(idx, 1);
  } else {
    current.push(val);
  }
  emit("update:modelValue", current);
  emit("selection-changed", current);
}

function getOptionLabel(opt: unknown): string {
  if (typeof opt === "object" && opt !== null) {
    return String((opt as Record<string, unknown>)[props.optionLabel] ?? "");
  }
  return String(opt);
}

function getOptionValue(opt: unknown): unknown {
  if (
    typeof opt === "object" &&
    opt !== null &&
    props.optionValue in (opt as Record<string, unknown>)
  ) {
    return (opt as Record<string, unknown>)[props.optionValue];
  }
  return opt;
}

const displaySummary = computed(() => {
  if (!Array.isArray(props.modelValue) || props.modelValue.length === 0) return props.placeholder;
  return `${Array.isArray(props.modelValue) ? props.modelValue.length : 0} items selected`;
});
</script>

<template>
  <div class="rk-multiselect p-multiselect relative inline-block w-full">
    <div
      class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-800 flex items-center justify-between cursor-pointer"
      @click="isOpen = !isOpen"
    >
      <span class="truncate text-gray-700 dark:text-gray-300">{{ displaySummary }}</span>
      <span class="text-xs text-gray-400">▼</span>
    </div>
    <div
      v-if="isOpen && options.length > 0"
      class="absolute z-50 left-0 right-0 mt-1 max-h-60 overflow-y-auto bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg py-1"
    >
      <div
        v-for="(option, idx) in options"
        :key="idx"
        :class="[
          'px-3 py-1.5 text-sm flex items-center gap-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700',
          isSelected(getOptionValue(option))
            ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400'
            : '',
        ]"
        @click="toggleItem(getOptionValue(option))"
      >
        <input
          type="checkbox"
          :checked="isSelected(getOptionValue(option))"
          class="rounded text-emerald-600 cursor-pointer pointer-events-none"
        />
        <span>{{ getOptionLabel(option) }}</span>
      </div>
    </div>
  </div>
</template>
