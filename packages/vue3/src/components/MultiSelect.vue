<script setup lang="ts">
import { computed, ref } from "vue";
import type { BaseMultiSelectProps } from "@rivet-kit/core";

export interface MultiSelectProps<TOption = unknown> extends BaseMultiSelectProps<TOption> {
  modelValue?: unknown;
}

const props = withDefaults(defineProps<MultiSelectProps>(), {
  modelValue: () => [],
  options: () => [],
  optionLabel: "label",
  optionValue: "value",
  placeholder: "Select items",
});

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
  <div class="hf-multiselect rk-multiselect">
    <div
      role="combobox"
      tabindex="0"
      :aria-expanded="isOpen"
      aria-haspopup="listbox"
      class="hf-multiselect__trigger"
      @click="isOpen = !isOpen"
      @keydown.enter.prevent="isOpen = !isOpen"
      @keydown.space.prevent="isOpen = !isOpen"
      @keydown.down.prevent="isOpen = true"
      @keydown.esc="isOpen = false"
    >
      <span class="hf-multiselect__label">{{ displaySummary }}</span>
      <span class="hf-multiselect__icon">▼</span>
    </div>
    <div
      v-if="isOpen && options.length > 0"
      role="listbox"
      aria-multiselectable="true"
      class="hf-multiselect__panel"
    >
      <ul class="hf-multiselect__items">
        <li
          v-for="(option, idx) in options"
          :key="idx"
          role="option"
          tabindex="0"
          :aria-selected="isSelected(getOptionValue(option))"
          :class="[
            'hf-multiselect__item',
            { 'hf-multiselect__item--selected': isSelected(getOptionValue(option)) },
          ]"
          @click="toggleItem(getOptionValue(option))"
          @keydown.enter.prevent="toggleItem(getOptionValue(option))"
          @keydown.space.prevent="toggleItem(getOptionValue(option))"
        >
          <input
            type="checkbox"
            :checked="isSelected(getOptionValue(option))"
            tabindex="-1"
            class="hf-multiselect__checkbox"
          />
          <span>{{ getOptionLabel(option) }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>
