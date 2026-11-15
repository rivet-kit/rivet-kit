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
  <header class="hf-navbar rk-navbar" :class="{ 'hf-navbar--scrolled': isScrolled }">
    <div class="hf-navbar__inner rk-navbar__inner">
      <div class="hf-navbar__start rk-navbar__start">
        <slot name="leading" />
        <a :href="homeTo" :to="homeTo" class="hf-navbar__brand rk-navbar__brand">
          <slot name="logo">
            <img
              :src="logoSrc"
              :alt="brandName"
              class="hf-navbar__brand-img rk-navbar__brand-img"
            />
            <span class="hf-navbar__brand-text rk-navbar__brand-text">{{ brandName }}</span>
          </slot>
        </a>
      </div>

      <!-- Center nav links -->
      <nav class="hf-navbar__links rk-navbar__links">
        <template v-for="link in props.links" :key="link.to ?? link.href ?? link.label">
          <a
            :href="link.href ?? link.to ?? '#'"
            :to="link.to"
            class="hf-navbar__link rk-navbar__link"
            :class="{ 'hf-navbar__link--active': link.active }"
          >
            {{ link.label }}
          </a>
        </template>
      </nav>

      <!-- Right controls -->
      <div class="hf-navbar__actions rk-navbar__actions">
        <LocaleSelect
          :locale="locale"
          :locale-options="localeOptions"
          :locale-aria-label="localeAriaLabel"
          :compact-mobile="compactMobile"
          @update:locale="handleLocaleChange"
        />

        <Button
          :icon="themeIcon"
          variant="ghost"
          size="sm"
          :title="themeLabel"
          :aria-label="themeLabel"
          :class="[
            'hf-navbar__theme-btn rk-navbar__theme-btn',
            { 'hf-navbar__theme-btn--compact': compactMobile },
          ]"
          @click="emit('toggle-theme')"
        />

        <div v-if="$slots.actions" class="hf-navbar__custom-actions rk-navbar__custom-actions">
          <slot name="actions" />
        </div>

        <Button
          icon="menu"
          variant="ghost"
          size="sm"
          class="hf-navbar__toggle rk-navbar__toggle"
          :aria-expanded="showMobileDrawer"
          :aria-label="showMobileDrawer ? menuCloseLabel : menuOpenLabel"
          @click="toggleDrawer"
        />
      </div>
    </div>

    <!-- Mobile drawer overlay -->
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
  </header>
</template>
