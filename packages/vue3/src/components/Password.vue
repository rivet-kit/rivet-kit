<script setup lang="ts">
import { ref } from "vue";
import type { BasePasswordProps } from "@rivet-kit/core";

export interface PasswordProps extends BasePasswordProps {
  modelValue?: string;
}

withDefaults(defineProps<PasswordProps>(), {
  modelValue: "",
  toggleMask: true,
  feedback: false,
  placeholder: "",
});

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const visible = ref(false);
</script>

<template>
  <div class="rk-password p-password relative inline-flex items-center w-full">
    <input
      :type="visible ? 'text' : 'password'"
      :value="modelValue"
      :placeholder="placeholder"
      class="rk-inputtext p-inputtext w-full px-3 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <button
      v-if="toggleMask"
      type="button"
      class="absolute right-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-xs px-1 cursor-pointer"
      @click="visible = !visible"
    >
      {{ visible ? "Hide" : "Show" }}
    </button>
  </div>
</template>
