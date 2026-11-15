<script setup lang="ts">
import Button from "../Button.vue";
import LocaleSelect from "./LocaleSelect.vue";
import type { AppNavbarLink, AppNavbarLocaleOption } from "@rivet-kit/core";

const props = defineProps<{
  visible: boolean;
  brandName: string;
  links: AppNavbarLink[];
  locale: string;
  localeOptions: AppNavbarLocaleOption[];
  localeAriaLabel: string;
  themeIcon: string;
  themeLabel: string;
  menuCloseLabel: string;
}>();

const emit = defineEmits<{
  close: [];
  "update:locale": [value: string];
  "toggle-theme": [];
}>();
</script>

<template>
  <Teleport to="body">
    <Transition name="hf-navbar-drawer">
      <div v-if="props.visible" class="hf-navbar__drawer" @keydown.escape="emit('close')">
        <div class="hf-navbar__drawer-backdrop" @click="emit('close')" />

        <div class="hf-navbar__drawer-panel">
          <div class="hf-navbar__drawer-header">
            <span class="hf-navbar__drawer-title">{{ props.brandName }}</span>
            <Button
              icon="close"
              variant="ghost"
              size="sm"
              class="hf-navbar__drawer-close"
              :aria-label="props.menuCloseLabel"
              @click="emit('close')"
            />
          </div>

          <div class="hf-navbar__drawer-content">
            <nav class="hf-navbar__drawer-nav rk-navbar__drawer-nav">
              <template v-for="link in props.links" :key="link.to ?? link.href ?? link.label">
                <a
                  :href="link.href ?? link.to ?? '#'"
                  :to="link.to"
                  class="hf-navbar__drawer-link rk-navbar__drawer-link"
                  :class="{ 'hf-navbar__drawer-link--active': link.active }"
                  @click="emit('close')"
                >
                  {{ link.label }}
                </a>
              </template>
            </nav>

            <div class="hf-navbar__drawer-divider" />

            <div class="hf-navbar__drawer-locale">
              <label class="hf-navbar__drawer-locale-label">
                {{ props.localeAriaLabel }}
              </label>
              <LocaleSelect
                :locale="props.locale"
                :locale-options="props.localeOptions"
                :locale-aria-label="props.localeAriaLabel"
                full-width
                @update:locale="(v) => emit('update:locale', v)"
              />
            </div>

            <Button
              :icon="props.themeIcon"
              :label="props.themeLabel"
              variant="ghost"
              size="sm"
              class="hf-navbar__drawer-theme"
              @click="emit('toggle-theme')"
            />

            <div class="hf-navbar__drawer-actions">
              <slot name="drawer-actions" :close="() => emit('close')" />
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

