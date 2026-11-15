<script setup lang="ts">
import { ref } from "vue";
import type { BasePasswordProps } from "@rivet-kit/core";
import HfIcon from "./HfIcon.vue";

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
  <div class="hf-password rk-password">
    <input
      :type="visible ? 'text' : 'password'"
      :value="modelValue"
      :placeholder="placeholder"
      class="hf-input hf-password__input"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <button
      v-if="toggleMask"
      type="button"
      tabindex="-1"
      :aria-label="visible ? 'Hide password' : 'Show password'"
      class="hf-password__toggle"
      @click="visible = !visible"
    >
      <HfIcon :name="visible ? 'eye' : 'lock'" :size="16" />
    </button>
  </div>
</template>
