<script setup lang="ts">
/**
 * AppNavbar — shared fixed top navigation bar for all Herbful frontend apps.
 *
 * Renders the Herbful logo/brand (or a caller-supplied `logo` slot), a
 * center row of desktop nav links, a locale switcher, a theme toggle, and a
 * mobile hamburger that opens a full-screen drawer (same links + locale +
 * theme, plus an optional `drawer-actions` slot). The bar's background fades
 * from transparent to a blurred `--hf-navbar-bg-rgb` panel once the page
 * scrolls past 20px. The drawer closes on Escape, on tapping the scrim, on
 * any link/locale selection, or via the scoped `close` function handed to
 * `drawer-actions`.
 *
 * Purely presentational: it owns no auth/theme/locale/router composables and
 * imports its `Button`/`Select` sibling components directly rather than
 * relying on host-app global registration, since apps register different
 * ui-kit component subsets. All differing per-app concerns (auth
 * CTA vs. user menu, matrix-app's extra links vs. marketing's simpler set)
 * are supplied by the host via props and the `logo`/`actions`/
 * `drawer-actions` slots — auth state, theme persistence, locale routing,
 * and active-link detection all stay in the host app's composables.
 *
 * Requires a globally-registered `RouterLink` component (i.e. `vue-router`
 * installed in the host app) when any `links` entry uses `to`.
 *
 * Props:
 * - `homeTo` (string, required) — router target for the logo link, e.g.
 *   `` `/${locale}/` ``.
 * - `links` (AppNavbarLink[], optional, default `[]`) — nav items rendered
 *   both in the desktop center row and the mobile drawer. `to` renders a
 *   `RouterLink`; `href` renders a plain external `<a>`. `active` is
 *   host-computed (this component has no router access to derive it).
 * - `locale` (string, required) — current locale value for the Select.
 * - `localeOptions` (AppNavbarLocaleOption[], required) — Select options.
 * - `localeAriaLabel` (string, required) — accessible label for the locale
 *   Select (desktop and mobile).
 * - `themeIcon` (string, required) — bare `IconName` for the theme toggle
 *   button, e.g. `"moon"` (host derives it from its own resolved theme).
 * - `themeLabel` (string, required) — tooltip/aria-label for the theme
 *   toggle, also used as the mobile drawer button's visible label.
 * - `brandName` (string, optional, default `"Herbful"`) — wordmark text
 *   used by the default `logo` slot content and the mobile drawer header.
 * - `logoSrc` (string, optional, default `"/logo-mark.svg"`) — image src for
 *   the default logo slot content.
 * - `menuOpenLabel` / `menuCloseLabel` (string, required) — aria-labels for
 *   the mobile hamburger button in its closed/open state.
 * - `compactMobile` (boolean, optional, default `false`) — hides the inline
 *   locale Select and theme-toggle Button below the `md` breakpoint, since
 *   both are already reachable from the hamburger drawer; the hamburger
 *   itself is unaffected. Desktop (`md` and up) is unchanged regardless of
 *   this prop — only content-dense mobile hosts (e.g. matrix-app's Matrix/
 *   World canvases, GitHub #305) opt in; other pages keep both controls
 *   inline on mobile too.
 *
 * Emits:
 * - `update:locale` (`value: string`) — fired when the locale Select changes
 *   (desktop or mobile); host is expected to use this as a `v-model`.
 * - `toggle-theme` (no payload) — fired when the theme button is clicked
 *   (desktop or mobile); host decides the next theme.
 *
 * Slots:
 * - `leading` — rendered before the logo link (e.g. a host-supplied back
 *   button for a sub-view like matrix-app's 3D World, GitHub #311); empty by
 *   default, so hosts that don't use it see no layout change.
 * - `logo` — replaces the default logo image + brand name.
 * - `actions` — desktop-only, right-aligned before the mobile hamburger
 *   (e.g. login/register buttons or a user avatar + dropdown menu).
 * - `drawer-actions` (scoped: `{ close: () => void }`) — mobile-drawer-only,
 *   rendered below the theme toggle (e.g. the mobile equivalent of
 *   `actions`); call `close()` after handling a selection to dismiss the
 *   drawer, matching the built-in links' own behavior.
 *
 * Exposes:
 * - `closeDrawer()` — imperatively closes the mobile drawer; for hosts that
 *   want a safety-net close on e.g. any route change (browser back/forward)
 *   in addition to the built-in Escape/scrim-click/link-click handling,
 *   via a template ref.
 */
import { ref, computed, onMounted, onUnmounted } from "vue";
import Button from "./Button.vue";
import Select from "./Select.vue";

export interface AppNavbarLink {
  label: string;
  to?: string;
  href?: string;
  active?: boolean;
}

export type AppNavbarLocaleOption = {
  label: string;
  value: string;
};

const props = withDefaults(
  defineProps<{
    homeTo: string;
    links?: AppNavbarLink[];
    locale: string;
    localeOptions: AppNavbarLocaleOption[];
    localeAriaLabel: string;
    themeIcon: string;
    themeLabel: string;
    brandName?: string;
    logoSrc?: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    compactMobile?: boolean;
  }>(),
  {
    links: () => [],
    brandName: "Herbful",
    logoSrc: "/logo-mark.svg",
    compactMobile: false,
  },
);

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
        <!-- Locale switcher (hidden below md when compactMobile — already
             reachable from the hamburger drawer, see #305) -->
        <Select
          :model-value="locale"
          :options="localeOptions"
          option-label="label"
          option-value="value"
          :show-clear="false"
          class="min-w-fit h-10"
          :class="{ 'hidden md:inline-flex': compactMobile }"
          :style="{ width: '80px' }"
          :aria-label="localeAriaLabel"
          @update:model-value="(v) => handleLocaleChange(String(v))"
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
    <Teleport to="body">
      <Transition name="hf-navbar-drawer">
        <div
          v-if="showMobileDrawer"
          class="fixed inset-0 z-[100]"
          @keydown.escape="closeDrawer"
        >
          <!-- Overlay scrim -->
          <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="closeDrawer" />

          <!-- Drawer panel -->
          <div
            class="absolute top-0 right-0 w-[min(340px,100vw)] h-dvh bg-[rgb(var(--hf-navbar-bg-rgb))] border-l border-[rgba(var(--hf-navbar-border-rgb),var(--hf-navbar-border-alpha))] backdrop-blur-md flex flex-col overflow-y-auto shadow-xl"
          >
            <!-- Close button / branding -->
            <div
              class="flex items-center justify-between p-4 border-b border-[rgba(var(--hf-navbar-border-rgb),var(--hf-navbar-border-alpha))]"
            >
              <span class="text-base font-bold text-[var(--hf-navbar-text)]">{{ brandName }}</span>
              <Button
                icon="close"
                text
                rounded
                class="min-w-[44px] min-h-[44px]"
                :aria-label="menuCloseLabel"
                @click="closeDrawer"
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
                  @click="closeDrawer"
                >
                  {{ link.label }}
                </a>
                <router-link
                  v-else-if="link.to"
                  :to="link.to"
                  class="block text-base font-medium text-[var(--hf-navbar-text)] py-2 px-3 rounded-lg hover:bg-[rgba(var(--hf-navbar-border-rgb),0.1)] transition-colors duration-200"
                  @click="closeDrawer"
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
                  {{ localeAriaLabel }}
                </label>
                <Select
                  :model-value="locale"
                  :options="localeOptions"
                  option-label="label"
                  option-value="value"
                  :show-clear="false"
                  class="w-full h-10"
                  @update:model-value="(v) => handleLocaleChange(String(v))"
                />
              </div>

              <!-- Theme toggle -->
              <Button
                :icon="themeIcon"
                :label="themeLabel"
                text
                class="justify-start px-3 min-h-[44px] text-[var(--hf-navbar-text)]"
                @click="emit('toggle-theme')"
              />

              <!-- Mobile-only actions (auth links / user menu, host-supplied) -->
              <div class="flex flex-col gap-2 mt-4">
                <slot name="drawer-actions" :close="closeDrawer" />
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </nav>
</template>

<style scoped>
/* @layer components + :where() — see Button.vue's own comment for why this
   is required (Tailwind v4 layer ordering + Vue scoped-style specificity),
   the same reasoning applies verbatim here. */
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
