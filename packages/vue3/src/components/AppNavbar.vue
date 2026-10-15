<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import Button from "./Button.vue";
import LocaleSelect from "./navbar/LocaleSelect.vue";
import NavbarMobileMenu from "./navbar/NavbarMobileMenu.vue";
import type { AppNavbarLink, AppNavbarLocaleOption, BaseAppNavbarProps } from "@rivet-kit/core";

export type { AppNavbarLink, AppNavbarLocaleOption };

const props = withDefaults(defineProps<BaseAppNavbarProps>(), {
  links: () => [],
  brandName: "Rivet",
  logoSrc: "/logo-mark.svg",
  compactMobile: false,
});

const emit = defineEmits<{
  "update:locale": [value: string];
  "toggle-theme": [];
}>();

const scrollY = ref(0);
const isScrolled = computed(() => scrollY.value > 20);
const showMobileDrawer = ref(false);

function handleScroll(): void {
  if (typeof window !== "undefined") {
    scrollY.value = window.scrollY;
  }
}

function closeDrawer(): void {
  showMobileDrawer.value = false;
}

function toggleDrawer(): void {
  showMobileDrawer.value = !showMobileDrawer.value;
}

function handleLocaleChange(value: string): void {
  emit("update:locale", value);
  closeDrawer();
}

function handleEscape(e: KeyboardEvent): void {
  if (e.key === "Escape" && showMobileDrawer.value) {
    closeDrawer();
  }
}

onMounted(() => {
  if (typeof window === "undefined") return;
  handleScroll();
  window.addEventListener("scroll", handleScroll);
  window.addEventListener("keydown", handleEscape);
});

onUnmounted(() => {
  if (typeof window === "undefined") return;
  window.removeEventListener("scroll", handleScroll);
  window.removeEventListener("keydown", handleEscape);
});

defineExpose({ closeDrawer });
</script>

<template>
  <nav
    class="fixed top-0 inset-x-0 z-50 h-16 flex items-center px-4 md:px-8 transition-all duration-300 ease-out will-change-[background-color,transform]"
    :class="{
      'bg-transparent border-b border-transparent': !isScrolled,
      'bg-[rgba(var(--hf-navbar-bg-rgb),0.75)] backdrop-blur-[16px] border-b border-[rgba(var(--hf-navbar-border-rgb),var(--hf-navbar-border-alpha))]':
        isScrolled,
    }"
  >
    <div class="flex items-center justify-between w-full">
      <div class="flex items-center gap-1">
        <!-- Host-supplied leading control (e.g. a back button) — empty by default -->
        <slot name="leading" />

        <!-- Logo -->
        <router-link
          :to="homeTo"
          class="flex items-center gap-2 hover:opacity-90 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-500/50 rounded-md p-1"
        >
          <slot name="logo">
            <img :src="logoSrc" :alt="brandName" class="w-7 h-7 flex-shrink-0" />
            <span class="text-base font-bold tracking-tight text-[var(--hf-navbar-text)]">{{
              brandName
            }}</span>
          </slot>
        </router-link>
      </div>

      <!-- Center nav links (desktop only) -->
      <div class="hidden md:flex items-center gap-8">
        <template v-for="link in props.links" :key="link.to ?? link.href ?? link.label">
          <a
            v-if="link.href"
            :href="link.href"
            class="relative text-sm font-medium text-[var(--hf-navbar-text-muted)] py-1 transition-colors duration-200 hover:text-[var(--hf-navbar-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-500/50 rounded"
          >
            {{ link.label }}
          </a>
          <router-link
            v-else-if="link.to"
            :to="link.to"
            class="relative text-sm font-medium text-[var(--hf-navbar-text-muted)] py-1 transition-colors duration-200 hover:text-[var(--hf-navbar-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-500/50 rounded"
            :class="{ 'text-[var(--hf-navbar-link-active)]': link.active }"
          >
            {{ link.label }}
            <span
              v-if="link.active"
              class="absolute bottom-0 inset-x-0 h-0.5 rounded-full bg-forest-500 dark:bg-forest-400"
            />
          </router-link>
        </template>
      </div>

      <!-- Right controls -->
      <div class="flex items-center gap-2 md:gap-4">
        <!-- Locale switcher (hidden below md when compactMobile) -->
        <LocaleSelect
          :locale="locale"
          :locale-options="localeOptions"
          :locale-aria-label="localeAriaLabel"
          :compact-mobile="compactMobile"
          @update:locale="handleLocaleChange"
        />

        <!-- Theme toggle (hidden below md when compactMobile, same reason) -->
        <Button
          :icon="themeIcon"
          text
          rounded
          severity="secondary"
          :title="themeLabel"
          :aria-label="themeLabel"
          class="min-w-[44px] min-h-[44px]"
          :class="{ 'hidden md:inline-flex': compactMobile }"
          @click="emit('toggle-theme')"
        />

        <!-- Desktop-only actions (auth CTA / user menu, host-supplied) -->
        <div class="hidden md:flex items-center gap-2">
          <slot name="actions" />
        </div>

        <!-- Mobile hamburger (mobile only) -->
        <Button
          icon="menu"
          text
          rounded
          class="md:hidden min-w-[44px] min-h-[44px]"
          :aria-expanded="showMobileDrawer"
          :aria-label="showMobileDrawer ? menuCloseLabel : menuOpenLabel"
          @click="toggleDrawer"
        />
      </div>
    </div>

    <!-- Mobile drawer (full-screen overlay from right) -->
    <NavbarMobileMenu
      :visible="showMobileDrawer"
      :brand-name="brandName"
      :links="props.links"
      :locale="locale"
      :locale-options="localeOptions"
      :locale-aria-label="localeAriaLabel"
      :theme-icon="themeIcon"
      :theme-label="themeLabel"
      :menu-close-label="menuCloseLabel"
      @close="closeDrawer"
      @update:locale="handleLocaleChange"
      @toggle-theme="emit('toggle-theme')"
    >
      <template #drawer-actions="slotProps">
        <slot name="drawer-actions" :close="slotProps.close" />
      </template>
    </NavbarMobileMenu>
  </nav>
</template>
