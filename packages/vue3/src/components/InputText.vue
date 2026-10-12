<script setup lang="ts">
defineProps<{
  modelValue?: string | number | null;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  autocomplete?: string;
  inputmode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search";
}>();

const emit = defineEmits<{
  "update:modelValue": [value: string];
  focus: [event: FocusEvent];
  blur: [event: FocusEvent];
  input: [value: string];
}>();

function onInput(event: Event) {
  const value = (event.target as HTMLInputElement).value;
  emit("update:modelValue", value);
  emit("input", value);
}
</script>

<template>
  <input
    :value="modelValue ?? ''"
    :placeholder="placeholder"
    :disabled="disabled"
    :required="required"
    :autocomplete="autocomplete"
    :inputmode="inputmode"
    class="hf-input"
    type="text"
    @input="onInput"
    @focus="$emit('focus', $event)"
    @blur="$emit('blur', $event)"
  />
</template>

<style scoped>
/* @layer components + :where() — see Button.vue's own comment for why this
   is required (Tailwind v4 layer ordering + Vue scoped-style specificity),
   the same reasoning applies verbatim here. */
@layer properties, theme, base, components, utilities;

@layer components {
  :where(.hf-input) {
    width: 100%;
    border: 1px solid rgba(23, 49, 36, 0.14);
    background: rgba(255, 255, 255, 0.5);
    color: var(--color-text-base, #173124);
    border-radius: 0.75rem;
    padding: 0.72rem 0.8rem;
    box-shadow: inset 0 1px 2px rgba(23, 49, 36, 0.03);
    transition:
      border-color 150ms ease,
      box-shadow 150ms ease;
  }

  :where(.hf-input):focus {
    outline: none;
    border-color: rgba(58, 145, 83, 0.7);
    box-shadow: 0 0 0 3px rgba(58, 145, 83, 0.14);
  }
}
</style>
