<script setup lang="ts">
import { ref, watch, nextTick, onMounted, onUnmounted } from "vue";
import type { BaseDrawerProps } from "@rivet-kit/core";

const props = withDefaults(defineProps<BaseDrawerProps>(), {
  position: "bottom",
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
    <div
      v-if="visible"
      class="hf-drawer"
      :class="`hf-drawer--${position}`"
      role="dialog"
      aria-modal="true"
    >
      <div class="hf-drawer__backdrop" @click="handleBackdropClick" />
      <div ref="panelRef" class="hf-drawer__panel" tabindex="-1">
        <div v-if="$slots.header" class="hf-drawer__header">
          <slot name="header" />
        </div>
        <div class="hf-drawer__content">
          <slot />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
@layer properties, theme, base, components, utilities;

@layer components {
  :where(.hf-drawer) {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: flex;
  }

  :where(.hf-drawer__backdrop) {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
  }

  :where(.hf-drawer__panel) {
    position: relative;
    background: var(--color-surface-raised, #fff);
    color: var(--color-text-base, #173124);
    box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.3);
    max-height: min(80vh, 640px);
    overflow-y: auto;
    padding: 1rem 1.25rem 1.25rem;
  }

  :where(.hf-drawer--bottom) {
    align-items: flex-end;
  }
  :where(.hf-drawer--bottom) :where(.hf-drawer__panel) {
    width: 100%;
    border-radius: 1rem 1rem 0 0;
  }

  :where(.hf-drawer--top) {
    align-items: flex-start;
  }
  :where(.hf-drawer--top) :where(.hf-drawer__panel) {
    width: 100%;
    border-radius: 0 0 1rem 1rem;
  }

  :where(.hf-drawer--left) {
    justify-content: flex-start;
  }
  :where(.hf-drawer--left) :where(.hf-drawer__panel) {
    height: 100%;
    max-height: none;
    width: min(85vw, 360px);
  }

  :where(.hf-drawer--right) {
    justify-content: flex-end;
  }
  :where(.hf-drawer--right) :where(.hf-drawer__panel) {
    height: 100%;
    max-height: none;
    width: min(85vw, 360px);
  }

  :where(.hf-drawer__header) {
    font-weight: 600;
    margin-bottom: 0.75rem;
  }
}
</style>
