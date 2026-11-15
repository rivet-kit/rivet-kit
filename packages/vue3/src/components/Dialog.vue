<script setup lang="ts">
import { ref, watch, nextTick, onMounted, onUnmounted, useId } from "vue";
import type { BaseDialogProps } from "@rivet-kit/core";
import {
  lockBodyScroll,
  unlockBodyScroll,
  trapFocus,
  initFocus,
  restoreFocus,
} from "@rivet-kit/core";
import HfIcon from "./HfIcon.vue";

export interface DialogProps extends BaseDialogProps {
  id?: string;
  header?: string;
}

const props = withDefaults(defineProps<DialogProps>(), {
  id: undefined,
  visible: false,
  header: undefined,
  closable: true,
  dismissableMask: true,
  closeOnEscape: true,
  blockScroll: true,
  teleport: true,
});

const emit = defineEmits<{ "update:visible": [value: boolean] }>();

const panelRef = ref<HTMLElement | null>(null);
const autoId = useId();
const headerId = props.id ? `${props.id}-header` : `dialog-header-${autoId}`;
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
      class="hf-dialog rk-dialog"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="header || $slots.header ? headerId : undefined"
    >
      <div class="hf-dialog__backdrop rk-dialog__backdrop" @click="handleBackdropClick" />
      <div ref="panelRef" class="hf-dialog__panel rk-dialog__panel" tabindex="-1">
        <div v-if="header || $slots.header" class="hf-dialog__header rk-dialog__header">
          <h3 :id="headerId" class="hf-dialog__title rk-dialog__title">
            <slot name="header">{{ header }}</slot>
          </h3>
          <button
            v-if="closable"
            type="button"
            class="hf-dialog__close rk-dialog__close"
            aria-label="Close"
            @click="close"
          >
            <HfIcon name="close" :size="16" />
          </button>
        </div>
        <div class="hf-dialog__content rk-dialog__content">
          <slot />
        </div>
        <div v-if="$slots.footer" class="hf-dialog__footer rk-dialog__footer">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>
