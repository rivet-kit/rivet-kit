<script setup lang="ts">
import { ref, watch, nextTick, onMounted, onUnmounted } from "vue";
import type { BaseDialogProps } from "@rivet-kit/core";

export interface DialogProps extends BaseDialogProps {
  header?: string;
}

const props = withDefaults(defineProps<DialogProps>(), {
  visible: false,
  header: undefined,
  dismissableMask: true,
  closeOnEscape: true,
  blockScroll: true,
  teleport: true,
});

const emit = defineEmits<{ "update:visible": [value: boolean] }>();

const panelRef = ref<HTMLElement | null>(null);
let prevActiveElement: HTMLElement | null = null;
let prevBodyOverflow = "";

function handleBackdropClick() {
  if (props.dismissableMask) {
    emit("update:visible", false);
  }
}

function handleKeyDown(e: KeyboardEvent) {
  if (!props.visible) return;

  if (e.key === "Escape" && props.closeOnEscape) {
    e.stopPropagation();
    emit("update:visible", false);
    return;
  }

  if (e.key === "Tab" && panelRef.value) {
    const focusables = Array.from(
      panelRef.value.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    );

    if (focusables.length === 0) {
      e.preventDefault();
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first || !panelRef.value.contains(document.activeElement)) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last || !panelRef.value.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }
  }
}

watch(
  () => props.visible,
  (newVal) => {
    if (typeof document === "undefined") return;

    if (newVal) {
      prevActiveElement = document.activeElement as HTMLElement | null;

      if (props.blockScroll) {
        prevBodyOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
      }

      nextTick(() => {
        if (!panelRef.value) return;
        const focusables = panelRef.value.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length > 0) {
          focusables[0].focus();
        } else {
          panelRef.value.focus();
        }
      });
    } else {
      if (props.blockScroll && prevBodyOverflow !== undefined) {
        document.body.style.overflow = prevBodyOverflow;
      }
      if (prevActiveElement) {
        prevActiveElement.focus?.();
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
    if (props.blockScroll && typeof document !== "undefined") {
      document.body.style.overflow = prevBodyOverflow;
    }
    if (prevActiveElement) {
      prevActiveElement.focus?.();
    }
  }
});
</script>

<template>
  <Teleport to="body" :disabled="teleport === false">
    <div v-if="visible" class="hf-dialog" role="dialog" aria-modal="true">
      <div class="hf-dialog__backdrop" @click="handleBackdropClick" />
      <div ref="panelRef" class="hf-dialog__panel" tabindex="-1">
        <div v-if="header" class="hf-dialog__header">{{ header }}</div>
        <div class="hf-dialog__content">
          <slot />
        </div>
        <div v-if="$slots.footer" class="hf-dialog__footer">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>
