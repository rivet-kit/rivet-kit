<script setup lang="ts">
import type { BaseCheckboxProps } from "@rivet-kit/core";

type CheckboxValue = string | number;

export interface CheckboxProps extends BaseCheckboxProps {
  modelValue?: boolean | CheckboxValue[];
  inputId?: string;
  value?: CheckboxValue;
}

const props = withDefaults(defineProps<CheckboxProps>(), {
  modelValue: false,
  inputId: "",
  value: "",
  binary: false,
});

const emit = defineEmits<{
  "update:modelValue": [value: boolean | CheckboxValue[]];
  blur: [event: FocusEvent];
}>();

function isChecked(): boolean {
  if (props.binary) return props.modelValue === true;
  return Array.isArray(props.modelValue) && props.modelValue.includes(props.value);
}

function onChange(event: Event) {
  const checked = (event.target as HTMLInputElement).checked;

  if (props.binary) {
    emit("update:modelValue", checked);
    return;
  }

  const current = Array.isArray(props.modelValue) ? [...props.modelValue] : [];
  if (checked) {
    if (!current.includes(props.value)) current.push(props.value);
  } else {
    const index = current.indexOf(props.value);
    if (index !== -1) current.splice(index, 1);
  }
  emit("update:modelValue", current);
}
</script>

<template>
  <input
    :id="inputId"
    type="checkbox"
    class="hf-checkbox"
    :checked="isChecked()"
    :disabled="disabled"
    @change="onChange"
    @blur="$emit('blur', $event)"
  />
</template>

