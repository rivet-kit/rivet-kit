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
      <div v-if="props.visible" class="fixed inset-0 z-[100]" @keydown.escape="emit('close')">
        <!-- Overlay scrim -->
        <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="emit('close')" />

        <!-- Drawer panel -->
        <div
          class="absolute top-0 right-0 w-[min(340px,100vw)] h-dvh bg-[rgb(var(--hf-navbar-bg-rgb))] border-l border-[rgba(var(--hf-navbar-border-rgb),var(--hf-navbar-border-alpha))] backdrop-blur-md flex flex-col overflow-y-auto shadow-xl"
        >
          <!-- Close button / branding -->
          <div
            class="flex items-center justify-between p-4 border-b border-[rgba(var(--hf-navbar-border-rgb),var(--hf-navbar-border-alpha))]"
          >
            <span class="text-base font-bold text-[var(--hf-navbar-text)]">{{
              props.brandName
            }}</span>
            <Button
              icon="close"
              text
              rounded
              class="min-w-[44px] min-h-[44px]"
              :aria-label="props.menuCloseLabel"
              @click="emit('close')"
            />
          </div>

          <!-- Mobile drawer content -->
          <div class="flex-1 p-4 flex flex-col gap-4">
            <!-- Nav links -->
            <template v-for="link in props.links" :key="link.to ?? link.href ?? link.label">
              <a
                v-if="link.href"
                :href="link.href"
                class="block text-base font-medium text-[var(--hf-navbar-text)] py-2 px-3 rounded-lg hover:bg-[rgba(var(--hf-navbar-border-rgb),0.1)] transition-colors duration-200"
                @click="emit('close')"
              >
                {{ link.label }}
              </a>
              <router-link
                v-else-if="link.to"
                :to="link.to"
                class="block text-base font-medium text-[var(--hf-navbar-text)] py-2 px-3 rounded-lg hover:bg-[rgba(var(--hf-navbar-border-rgb),0.1)] transition-colors duration-200"
                @click="emit('close')"
              >
                {{ link.label }}
              </router-link>
            </template>

            <!-- Divider -->
            <div class="my-2 h-px bg-[rgba(var(--hf-navbar-border-rgb),0.1)]" />

            <!-- Locale switcher -->
            <div class="px-3">
              <label
                class="block text-xs font-semibold text-[var(--hf-navbar-text-muted)] mb-2 uppercase tracking-widest"
              >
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

            <!-- Theme toggle -->
            <Button
              :icon="props.themeIcon"
              :label="props.themeLabel"
              text
              class="justify-start px-3 min-h-[44px] text-[var(--hf-navbar-text)]"
              @click="emit('toggle-theme')"
            />

            <!-- Mobile-only actions (auth links / user menu, host-supplied) -->
            <div class="flex flex-col gap-2 mt-4">
              <slot name="drawer-actions" :close="() => emit('close')" />
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
@layer properties, theme, base, components, utilities;

@layer components {
  :where(.hf-navbar-drawer-enter-active),
  :where(.hf-navbar-drawer-leave-active) {
    transition: opacity 0.2s ease;
  }
  :where(.hf-navbar-drawer-enter-active) > :last-child,
  :where(.hf-navbar-drawer-leave-active) > :last-child {
    transition: transform 0.25s ease;
  }
  :where(.hf-navbar-drawer-enter-from),
  :where(.hf-navbar-drawer-leave-to) {
    opacity: 0;
  }
  :where(.hf-navbar-drawer-enter-from) > :last-child,
  :where(.hf-navbar-drawer-leave-to) > :last-child {
    transform: translateX(100%);
  }
}
</style>
