<script setup lang="ts">
import Select from "../Select.vue";
import type { AppNavbarLocaleOption } from "@rivet-kit/core";

const props = withDefaults(
  defineProps<{
    locale: string;
    localeOptions: AppNavbarLocaleOption[];
    localeAriaLabel: string;
    compactMobile?: boolean;
    fullWidth?: boolean;
  }>(),
  {
    compactMobile: false,
    fullWidth: false,
  },
);

const emit = defineEmits<{
  "update:locale": [value: string];
}>();
</script>

<template>
  <Select
    :model-value="props.locale"
    :options="props.localeOptions"
    option-label="label"
    option-value="value"
    :show-clear="false"
    :class="[
      fullWidth ? 'w-full h-10' : 'min-w-fit h-10',
      { 'hidden md:inline-flex': compactMobile && !fullWidth },
    ]"
    :style="fullWidth ? undefined : { width: '80px' }"
    :aria-label="props.localeAriaLabel"
    @update:model-value="(v) => emit('update:locale', String(v))"
  />
</template>
