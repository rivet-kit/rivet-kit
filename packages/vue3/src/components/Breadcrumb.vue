<script setup lang="ts">
import type { BaseBreadcrumbProps } from "@rivet-kit/core";

defineProps<BaseBreadcrumbProps>();
</script>

<template>
  <nav class="hf-breadcrumb rk-breadcrumb" aria-label="Breadcrumb">
    <span v-if="home" class="hf-breadcrumb__item">
      <a v-if="home.url" :href="home.url" class="hf-breadcrumb__link">
        <i v-if="home.icon" :class="home.icon" />
        <span v-else>Home</span>
      </a>
      <span v-else class="hf-breadcrumb__home"><i v-if="home.icon" :class="home.icon" /></span>
      <span class="hf-breadcrumb__separator">/</span>
    </span>
    <template v-for="(item, index) in model ?? []" :key="index">
      <a v-if="item.url" :href="item.url" class="hf-breadcrumb__link">
        <i v-if="item.icon" :class="[item.icon, 'hf-breadcrumb__icon']" />
        {{ item.label }}
      </a>
      <span v-else class="hf-breadcrumb__label">
        <i v-if="item.icon" :class="[item.icon, 'hf-breadcrumb__icon']" />
        {{ item.label }}
      </span>
      <span v-if="index < (model?.length ?? 0) - 1" class="hf-breadcrumb__separator">/</span>
    </template>
  </nav>
</template>
