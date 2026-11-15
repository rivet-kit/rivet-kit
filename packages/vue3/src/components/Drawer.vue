<script setup lang="ts">
import { ref, watch, nextTick, onMounted, onUnmounted, useId } from "vue";
import type { BaseDrawerProps } from "@rivet-kit/core";
import {
  lockBodyScroll,
  unlockBodyScroll,
  trapFocus,
  initFocus,
  restoreFocus,
} from "@rivet-kit/core";
import HfIcon from "./HfIcon.vue";

export interface DrawerProps extends BaseDrawerProps {
  id?: string;
  header?: string;
  closable?: boolean;
}

const props = withDefaults(defineProps<DrawerProps>(), {
  id: undefined,
  header: undefined,
  position: "bottom",
  closable: true,
  dismissableMask: true,
  closeOnEscape: true,
  blockScroll: true,
  teleport: true,
});

const emit = defineEmits<{ "update:visible": [value: boolean] }>();

const panelRef = ref<HTMLElement | null>(null);
const autoId = useId();
const headerId = props.id ? `${props.id}-header` : `drawer-header-${autoId}`;
let prevActiveElement: HTMLElement | null = null;

function close() {
  emit("update:visible", false);
}

function handleBackdropClick() {
  if (props.dismissableMask) {
    close();
  }
}

function handleKeyDown(e: KeyboardEvent) {
  if (!props.visible) return;

  if (e.key === "Escape" && props.closeOnEscape) {
    e.stopPropagation();
    close();
    return;
  }

  if (e.key === "Tab" && panelRef.value) {
    trapFocus(panelRef.value, e);
  }
}

watch(
  () => props.visible,
  (newVal) => {
    if (typeof document === "undefined") return;

    if (newVal) {
      prevActiveElement = document.activeElement as HTMLElement | null;
      if (props.blockScroll) {
        lockBodyScroll();
      }

      nextTick(() => {
        if (panelRef.value) {
          initFocus(panelRef.value);
        }
      });
    } else {
      if (props.blockScroll) {
        unlockBodyScroll();
      }
      if (prevActiveElement) {
        restoreFocus(prevActiveElement);
        prevActiveElement = null;
      }
    }
  },
  { immediate: true },
);

onMounted(() => {
  if (typeof window !== "undefined") {
    window.addEventListener("keydown", handleKeyDown);
  }
});

onUnmounted(() => {
  if (typeof window !== "undefined") {
    window.removeEventListener("keydown", handleKeyDown);
  }
  if (props.visible) {
    if (props.blockScroll) {
      unlockBodyScroll();
    }
    if (prevActiveElement) {
      restoreFocus(prevActiveElement);
    }
  }
});
</script>

<template>
  <Teleport to="body" :disabled="teleport === false">
    <div
      v-if="visible"
      :id="id"
      class="hf-drawer rk-drawer"
      :class="[`hf-drawer--${position}`]"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="header || $slots.header ? headerId : undefined"
    >
      <div class="hf-drawer__backdrop rk-drawer__backdrop" @click="handleBackdropClick" />
      <div ref="panelRef" class="hf-drawer__panel rk-drawer__panel" tabindex="-1">
        <div v-if="header || $slots.header" class="hf-drawer__header rk-drawer__header">
          <span :id="headerId" class="hf-drawer__title rk-drawer__title">
            <slot name="header">{{ header }}</slot>
          </span>
          <button
            v-if="closable"
            type="button"
            class="hf-drawer__close rk-drawer__close"
            aria-label="Close"
            @click="close"
          >
            <HfIcon name="close" :size="16" />
          </button>
        </div>
        <div class="hf-drawer__content rk-drawer__content">
          <slot />
        </div>
      </div>
    </div>
  </Teleport>
</template>
