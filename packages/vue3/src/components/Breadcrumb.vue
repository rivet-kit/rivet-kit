<script setup lang="ts">
defineProps<{
  model?: Array<{ label?: string; url?: string; route?: string; icon?: string }>;
  home?: { icon?: string; url?: string };
}>();
</script>

<template>
  <nav
    class="rk-breadcrumb p-breadcrumb flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
    aria-label="Breadcrumb"
  >
    <span v-if="home" class="inline-flex items-center">
      <a v-if="home.url" :href="home.url" class="hover:text-emerald-600">
        <i v-if="home.icon" :class="home.icon" />
        <span v-else>Home</span>
      </a>
      <span v-else class="text-gray-400"><i v-if="home.icon" :class="home.icon" /></span>
      <span class="mx-2 text-gray-400">/</span>
    </span>
    <template v-for="(item, index) in model ?? []" :key="index">
      <a v-if="item.url" :href="item.url" class="hover:text-emerald-600 font-medium">
        <i v-if="item.icon" :class="[item.icon, 'mr-1']" />
        {{ item.label }}
      </a>
      <span v-else class="font-medium text-gray-800 dark:text-gray-200">
        <i v-if="item.icon" :class="[item.icon, 'mr-1']" />
        {{ item.label }}
      </span>
      <span v-if="index < (model?.length ?? 0) - 1" class="mx-2 text-gray-400">/</span>
    </template>
  </nav>
</template>
