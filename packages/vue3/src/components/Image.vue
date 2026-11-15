<script setup lang="ts">
import { ref } from "vue";
import type { BaseImageProps } from "@rivet-kit/core";

export type ImageProps = BaseImageProps;

const props = withDefaults(defineProps<ImageProps>(), {
  preview: false,
  alt: "",
});

const showPreview = ref(false);
</script>

<template>
  <span :class="['hf-image rk-image', props.preview ? 'hf-image--previewable' : '']">
    <img
      :src="props.src"
      :alt="props.alt"
      :width="props.width"
      :height="props.height"
      class="hf-image__img"
      @click="props.preview && (showPreview = true)"
    />
    <div
      v-if="props.preview && showPreview"
      class="hf-image__preview-mask"
      @click="showPreview = false"
    >
      <img
        :src="props.src"
        :alt="props.alt"
        class="hf-image__preview-img"
      />
    </div>
  </span>
</template>
