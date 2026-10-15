import { ref, onMounted, onBeforeUnmount, type Ref } from "vue";

export interface UseFilterReturn {
  openFilterIndex: Ref<number | null>;
  toggleFilter: (index: number) => void;
  closeFilter: () => void;
  bindDocumentListeners: (wrapElement: Ref<HTMLElement | null>) => void;
}

export function useFilter(): UseFilterReturn {
  const openFilterIndex = ref<number | null>(null);

  const toggleFilter = (index: number) => {
    openFilterIndex.value = openFilterIndex.value === index ? null : index;
  };

  const closeFilter = () => {
    openFilterIndex.value = null;
  };

  const bindDocumentListeners = (wrapElement: Ref<HTMLElement | null>) => {
    const onDocumentClick = (event: MouseEvent) => {
      if (openFilterIndex.value === null) return;
      if (wrapElement.value && !wrapElement.value.contains(event.target as Node)) {
        closeFilter();
      }
    };

    const onDocumentKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeFilter();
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
