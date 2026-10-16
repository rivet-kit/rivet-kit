<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";
import type { BaseMenuItem as MenuItem, BaseMenuProps } from "@rivet-kit/core";
import HfIcon from "./HfIcon.vue";
import type { IconName } from "../icons/icon.types.ts";

export type { MenuItem };

const props = withDefaults(defineProps<BaseMenuProps>(), {
  model: () => [],
  popup: false,
});

const MENU_MIN_WIDTH = 220;

const visible = ref(false);
const anchorRect = ref({ top: 0, left: 0, width: 0, height: 0 });

function getMenuPosition() {
  const viewportWidth = typeof window !== "undefined" ? window.innerWidth : Infinity;
  const maxLeft = viewportWidth - MENU_MIN_WIDTH - 8;
  return {
    top: `${Math.max(anchorRect.value.top + anchorRect.value.height + 8, 8)}px`,
    left: `${Math.max(Math.min(anchorRect.value.left, maxLeft), 8)}px`,
  };
}

function toggle(event?: Event) {
  if (!event) {
    visible.value = !visible.value;
    return;
  }

  const target = event.currentTarget as HTMLElement | null;
  if (target) {
    const rect = target.getBoundingClientRect();
    anchorRect.value = rect;
  }

  visible.value = !visible.value;
}

function show(event?: Event) {
  if (event) {
    const target = event.currentTarget as HTMLElement | null;
    if (target) {
      anchorRect.value = target.getBoundingClientRect();
    }
  }
  visible.value = true;
}

function hide() {
  visible.value = false;
}

// Separators render as <hr>, never as a button, so they can't reach here.
function handleAction(item: MenuItem) {
  hide();
  item.command?.();
}

const menuItems = computed(() => props.model ?? []);

function handleWindowClick(event: MouseEvent) {
  const trigger = (event.target as HTMLElement | null)?.closest("[data-hf-menu-trigger]");
  if (trigger) {
    return;
  }

  const container = (event.target as HTMLElement | null)?.closest(".hf-menu-popup");
  if (!container) {
    hide();
  }
}

onBeforeUnmount(() => {
  window.removeEventListener("click", handleWindowClick);
});

if (typeof window !== "undefined") {
  window.addEventListener("click", handleWindowClick);
}

function handleKeyDown(e: KeyboardEvent) {
  const container = (e.currentTarget ||
    (e.target as HTMLElement)?.closest('[role="menu"]')) as HTMLElement | null;
  if (!container) return;
  const items = Array.from(
    container.querySelectorAll<HTMLElement>('[role="menuitem"]:not([disabled])'),
  );
  if (items.length === 0) return;

  const target = (e.target as HTMLElement | null)?.closest(
    '[role="menuitem"]',
  ) as HTMLElement | null;
  let idx = target ? items.indexOf(target) : -1;
  if (idx === -1 && typeof document !== "undefined" && document.activeElement) {
    idx = items.indexOf(document.activeElement as HTMLElement);
  }
  if (idx === -1) idx = 0;

  if (e.key === "ArrowDown") {
    e.preventDefault();
    const next = items[(idx + 1) % items.length];
    next?.focus();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    const prev = items[(idx - 1 + items.length) % items.length];
    prev?.focus();
  } else if (e.key === "Home") {
    e.preventDefault();
    items[0]?.focus();
  } else if (e.key === "End") {
    e.preventDefault();
    items[items.length - 1]?.focus();
  } else if (e.key === "Escape" && props.popup) {
    e.preventDefault();
    hide();
  }
}

defineExpose({ toggle, show, hide });
</script>

<template>
  <div v-if="popup" class="hf-menu-portal">
    <Transition name="hf-menu-fade">
      <div
        v-if="visible"
        class="hf-menu-popup"
        role="menu"
        :style="getMenuPosition()"
        @keydown="handleKeyDown"
      >
        <div v-for="(item, index) in menuItems" :key="`${item.label ?? 'item'}-${index}`">
          <hr v-if="item.separator" class="hf-menu-separator" />
          <button
            v-else
            type="button"
            role="menuitem"
            tabindex="0"
            class="hf-menu-item"
            @click="handleAction(item)"
          >
            <span v-if="item.icon" class="hf-menu-item__icon"
              ><HfIcon :name="item.icon as IconName" size="1rem"
            /></span>
            <span>{{ item.label }}</span>
          </button>
        </div>
      </div>
    </Transition>
  </div>

  <ul v-else class="hf-menu" role="menu" @keydown="handleKeyDown">
    <li
      v-for="(item, index) in menuItems"
      :key="`${item.label ?? 'item'}-${index}`"
      role="menuitem"
      tabindex="0"
      @click="item.command?.()"
      @keydown.enter="item.command?.()"
      @keydown.space.prevent="item.command?.()"
    >
      <span v-if="item.icon" class="hf-menu-item__icon"
        ><HfIcon :name="item.icon as IconName" size="1rem"
      /></span>
      {{ item.label }}
    </li>
  </ul>
</template>

<style scoped>
/* @layer components + :where() — see Button.vue's own comment for why this
   is required (Tailwind v4 layer ordering + Vue scoped-style specificity),
   the same reasoning applies verbatim here. */
@layer properties, theme, base, components, utilities;

@layer components {
  :where(.hf-menu-portal) {
    position: relative;
    z-index: 100;
  }

  :where(.hf-menu-popup) {
    position: fixed;
    min-width: 220px;
    background: var(--color-surface-raised, rgba(255, 255, 255, 0.96));
    border: 1px solid var(--color-border-default, rgba(23, 49, 36, 0.14));
    box-shadow: var(--shadow-card, 0 12px 28px rgba(0, 0, 0, 0.18));
    border-radius: 0.9rem;
    padding: 0.5rem;
    z-index: 200;
    color: var(--color-text-base, #173124);
  }

  :where(.hf-menu-item) {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 0.625rem;
    padding: 0.7rem 0.8rem;
    border: 0;
    background: transparent;
    color: inherit;
    border-radius: 0.7rem;
    text-align: left;
    cursor: pointer;
  }

  :where(.hf-menu-item):hover {
    background: var(--color-surface-overlay, rgba(23, 49, 36, 0.04));
  }

  :where(.hf-menu-item__icon) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1rem;
    height: 1rem;
  }

  :where(.hf-menu-separator) {
    border: 0;
    border-top: 1px solid var(--color-border-subtle, rgba(23, 49, 36, 0.08));
    margin: 0.25rem 0;
  }

  :where(.hf-menu-fade-enter-active),
  :where(.hf-menu-fade-leave-active) {
    transition:
      opacity 0.15s ease,
      transform 0.15s ease;
  }

  :where(.hf-menu-fade-enter-from),
  :where(.hf-menu-fade-leave-to) {
    opacity: 0;
    transform: translateY(-4px);
  }
}
</style>
