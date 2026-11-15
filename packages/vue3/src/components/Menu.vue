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
  <div v-if="popup" class="hf-menu-portal rk-menu-portal">
    <Transition name="hf-menu-fade">
      <div
        v-if="visible"
        class="hf-menu-popup rk-menu-popup"
        role="menu"
        :style="getMenuPosition()"
        @keydown="handleKeyDown"
      >
        <div v-for="(item, index) in menuItems" :key="`${item.label ?? 'item'}-${index}`">
          <hr v-if="item.separator" class="hf-menu-separator rk-menu-separator" />
          <button
            v-else
            type="button"
            role="menuitem"
            tabindex="0"
            :disabled="item.disabled"
            :class="['hf-menu-item rk-menu-item', { 'hf-menu-item--disabled': item.disabled }]"
            @click="!item.disabled && handleAction(item)"
          >
            <span v-if="item.icon" class="hf-menu-item__icon rk-menu-item__icon"
              ><HfIcon :name="item.icon as IconName" size="1rem"
            /></span>
            <span class="hf-menu__label rk-menu__label">{{ item.label }}</span>
          </button>
        </div>
      </div>
    </Transition>
  </div>

  <ul v-else class="hf-menu rk-menu" role="menu" @keydown="handleKeyDown">
    <template v-for="(item, index) in menuItems" :key="`${item.label ?? 'item'}-${index}`">
      <li v-if="item.separator" role="separator">
        <hr class="hf-menu-separator rk-menu-separator" />
      </li>
      <li
        v-else
        role="menuitem"
        :tabindex="item.disabled ? -1 : 0"
        :aria-disabled="item.disabled || undefined"
        :class="['hf-menu-item rk-menu-item', { 'hf-menu-item--disabled': item.disabled }]"
        @click="!item.disabled && item.command?.()"
        @keydown.enter="!item.disabled && item.command?.()"
        @keydown.space.prevent="!item.disabled && item.command?.()"
      >
        <a v-if="item.url" :href="item.url" class="hf-menu__link rk-menu__link">
          <span v-if="item.icon" class="hf-menu-item__icon rk-menu-item__icon"
            ><HfIcon :name="item.icon as IconName" size="1rem"
          /></span>
          <span class="hf-menu__label rk-menu__label">{{ item.label }}</span>
        </a>
        <template v-else>
          <span v-if="item.icon" class="hf-menu-item__icon rk-menu-item__icon"
            ><HfIcon :name="item.icon as IconName" size="1rem"
          /></span>
          <span class="hf-menu__label rk-menu__label">{{ item.label }}</span>
        </template>
      </li>
    </template>
  </ul>
</template>
