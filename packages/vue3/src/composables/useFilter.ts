import { ref, onMounted, onBeforeUnmount, type Ref } from "vue";

export interface UseFilterReturn {
  openFilterIndex: Ref<number | null>;
  toggleFilter: (index: number) => void;
  closeFilter: () => void;
  bindDocumentListeners: (
    wrapElement: Ref<HTMLElement | null>,
    popoverElement?: Ref<HTMLElement | null>,
    onClose?: () => void,
  ) => void;
}

export function useFilter(): UseFilterReturn {
  const openFilterIndex = ref<number | null>(null);

  const toggleFilter = (index: number) => {
    openFilterIndex.value = openFilterIndex.value === index ? null : index;
  };

  const closeFilter = () => {
    openFilterIndex.value = null;
  };

  const bindDocumentListeners = (
    wrapElement: Ref<HTMLElement | null>,
    popoverElement?: Ref<HTMLElement | null>,
    onClose?: () => void,
  ) => {
    const onDocumentClick = (event: MouseEvent) => {
      if (openFilterIndex.value === null) return;
      const target = event.target as Node | null;
      if (!target) return;
      if (wrapElement.value?.contains(target)) return;
      if (popoverElement?.value?.contains(target)) return;
      if (
        target instanceof Element &&
        target.closest(".hf-multiselect__panel, .rk-multiselect__panel")
      ) {
        return;
      }
      closeFilter();
      onClose?.();
    };

    const onDocumentKeydown = (event: KeyboardEvent) => {
      if (openFilterIndex.value === null) return;
      if (event.key === "Escape" && !event.defaultPrevented) {
        closeFilter();
        onClose?.();
      }
    };

    onMounted(() => {
      document.addEventListener("click", onDocumentClick);
      document.addEventListener("keydown", onDocumentKeydown);
    });

    onBeforeUnmount(() => {
      document.removeEventListener("click", onDocumentClick);
      document.removeEventListener("keydown", onDocumentKeydown);
    });
  };

  return {
    openFilterIndex,
    toggleFilter,
    closeFilter,
    bindDocumentListeners,
  };
}
