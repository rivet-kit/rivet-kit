<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import { applyFloatingPosition, restoreFocus, type BaseMultiSelectProps } from "@rivet-kit/core";

export interface MultiSelectProps<TOption = unknown> extends BaseMultiSelectProps<TOption> {
  modelValue?: unknown;
  emptyFilterMessage?: string;
  ariaLabel?: string;
}

const props = withDefaults(defineProps<MultiSelectProps>(), {
  modelValue: () => [],
  options: () => [],
  optionLabel: "label",
  optionValue: "value",
  placeholder: "Select items",
  disabled: false,
  filter: false,
  filterPlaceholder: "Search...",
  emptyFilterMessage: "No results found",
  maxSelectedLabels: 3,
  selectedItemsLabel: undefined,
  display: "comma",
  showClear: false,
  invalid: false,
  teleport: true,
  ariaLabel: undefined,
});

const emit = defineEmits<{
  "update:modelValue": [value: unknown[]];
  "selection-changed": [value: unknown[]];
}>();

const rootRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLElement | null>(null);
const panelRef = ref<HTMLElement | null>(null);
const filterInputRef = ref<HTMLInputElement | null>(null);

const isOpen = ref(false);
const filterText = ref("");
const activeIndex = ref(-1);

const listboxId = `rivet-ms-${useId()}`;

const selectedValues = computed<unknown[]>(() =>
  Array.isArray(props.modelValue) ? props.modelValue : [],
);

function getOptionLabel(opt: unknown): string {
  if (typeof opt === "object" && opt !== null) {
    const rec = opt as Record<string, unknown>;
    return String(rec[props.optionLabel] ?? rec.label ?? rec.value ?? "");
  }
  return String(opt ?? "");
}

function getOptionValue(opt: unknown): unknown {
  if (
    typeof opt === "object" &&
    opt !== null &&
    props.optionValue in (opt as Record<string, unknown>)
  ) {
    return (opt as Record<string, unknown>)[props.optionValue];
  }
  return opt;
}

function isSelected(val: unknown): boolean {
  return selectedValues.value.includes(val);
}

const filteredOptions = computed(() => {
  if (!props.filter || !filterText.value.trim()) return props.options;
  const q = filterText.value.trim().toLowerCase();
  return props.options.filter((opt) => getOptionLabel(opt).toLowerCase().includes(q));
});

const activeDescendant = computed(() =>
  isOpen.value && activeIndex.value >= 0 && activeIndex.value < filteredOptions.value.length
    ? `${listboxId}-opt-${activeIndex.value}`
    : undefined,
);

function emitValues(next: unknown[]) {
  emit("update:modelValue", next);
  emit("selection-changed", next);
}

function toggleItem(val: unknown) {
  if (props.disabled) return;
  const current = [...selectedValues.value];
  const idx = current.indexOf(val);
  if (idx > -1) {
    current.splice(idx, 1);
  } else {
    current.push(val);
  }
  emitValues(current);
}

function removeItem(val: unknown) {
  if (props.disabled) return;
  emitValues(selectedValues.value.filter((v) => v !== val));
}

function clearSelection() {
  if (props.disabled) return;
  emitValues([]);
}

function getLabelForValue(val: unknown): string {
  const matched = props.options.find((opt) => getOptionValue(opt) === val);
  return matched !== undefined ? getOptionLabel(matched) : String(val);
}

const displaySummary = computed(() => {
  const vals = selectedValues.value;
  if (vals.length === 0) return props.placeholder;
  if (vals.length <= props.maxSelectedLabels) {
    return vals.map(getLabelForValue).join(", ");
  }
  return props.selectedItemsLabel
    ? props.selectedItemsLabel.replace("{0}", String(vals.length))
    : `${vals.length} items selected`;
});

function repositionPanel() {
  if (!props.teleport || !isOpen.value) return;
  if (triggerRef.value && panelRef.value) {
    applyFloatingPosition(triggerRef.value, panelRef.value, { matchWidth: true, offset: 4 });
  }
}

function openPanel(initialIdx = 0) {
  if (props.disabled) return;
  isOpen.value = true;
  activeIndex.value =
    filteredOptions.value.length > 0 ? Math.min(initialIdx, filteredOptions.value.length - 1) : -1;
}

function closePanel(returnFocus = false) {
  if (!isOpen.value) return;
  isOpen.value = false;
  activeIndex.value = -1;
  filterText.value = "";
  if (returnFocus && triggerRef.value) {
    restoreFocus(triggerRef.value);
  }
}

function moveActive(delta: number) {
  const len = filteredOptions.value.length;
  if (len === 0) return;
  if (activeIndex.value < 0) {
    activeIndex.value = delta > 0 ? 0 : len - 1;
  } else {
    activeIndex.value = (activeIndex.value + delta + len) % len;
  }
}

function handleTypeahead(key: string) {
  const len = filteredOptions.value.length;
  if (len === 0) return;
  const lower = key.toLowerCase();
  const start = activeIndex.value >= 0 ? (activeIndex.value + 1) % len : 0;
  for (let offset = 0; offset < len; offset += 1) {
    const idx = (start + offset) % len;
    if (getOptionLabel(filteredOptions.value[idx]).toLowerCase().startsWith(lower)) {
      activeIndex.value = idx;
      return;
    }
  }
}

function handleKeydown(event: KeyboardEvent, inFilter = false) {
  if (props.disabled) return;

  switch (event.key) {
    case "ArrowDown":
      event.preventDefault();
      if (!isOpen.value) {
        openPanel(0);
      } else {
        moveActive(1);
      }
      return;
    case "ArrowUp":
      event.preventDefault();
      if (!isOpen.value) {
        openPanel(Math.max(0, filteredOptions.value.length - 1));
      } else {
        moveActive(-1);
      }
      return;
    case "Home":
      if (isOpen.value && !inFilter && filteredOptions.value.length > 0) {
        event.preventDefault();
        activeIndex.value = 0;
      }
      return;
    case "End":
      if (isOpen.value && !inFilter && filteredOptions.value.length > 0) {
        event.preventDefault();
        activeIndex.value = filteredOptions.value.length - 1;
      }
      return;
    case "Enter":
      event.preventDefault();
      if (!isOpen.value) {
        openPanel(0);
      } else if (activeIndex.value >= 0 && activeIndex.value < filteredOptions.value.length) {
        toggleItem(getOptionValue(filteredOptions.value[activeIndex.value]));
      }
      return;
    case " ":
      if (inFilter) return;
      event.preventDefault();
      if (!isOpen.value) {
        openPanel(0);
      } else if (activeIndex.value >= 0 && activeIndex.value < filteredOptions.value.length) {
        toggleItem(getOptionValue(filteredOptions.value[activeIndex.value]));
      }
      return;
    case "Escape":
    case "Esc":
    case "esc":
      if (isOpen.value) {
        event.preventDefault();
        event.stopPropagation();
        closePanel(true);
      }
      return;
    case "Tab":
      if (isOpen.value) {
        closePanel(false);
      }
      return;
    default:
      if (
        !inFilter &&
        isOpen.value &&
        event.key.length === 1 &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey
      ) {
        handleTypeahead(event.key);
      }
  }
}

function onDocumentClick(event: MouseEvent) {
  if (!isOpen.value) return;
  const target = event.target as Node | null;
  if (!target) return;
  if (rootRef.value?.contains(target)) return;
  if (panelRef.value?.contains(target)) return;
  closePanel(false);
}

watch(filteredOptions, (opts) => {
  if (opts.length === 0) {
    activeIndex.value = -1;
  } else if (activeIndex.value >= opts.length) {
    activeIndex.value = 0;
  }
});

watch(isOpen, (open) => {
  if (typeof window !== "undefined") {
    window.removeEventListener("scroll", repositionPanel, true);
    window.removeEventListener("resize", repositionPanel);
  }
  if (open) {
    nextTick(() => {
      repositionPanel();
      if (props.filter && filterInputRef.value) {
        filterInputRef.value.focus();
      }
      if (props.teleport && typeof window !== "undefined") {
        window.addEventListener("scroll", repositionPanel, true);
        window.addEventListener("resize", repositionPanel);
      }
    });
  }
});

onMounted(() => {
  document.addEventListener("click", onDocumentClick);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", onDocumentClick);
  if (typeof window !== "undefined") {
    window.removeEventListener("scroll", repositionPanel, true);
    window.removeEventListener("resize", repositionPanel);
  }
});
</script>

<template>
  <div ref="rootRef" class="hf-multiselect rk-multiselect">
    <div
      ref="triggerRef"
      role="combobox"
      :tabindex="disabled ? -1 : 0"
      :aria-expanded="isOpen"
      :aria-controls="listboxId"
      :aria-activedescendant="activeDescendant"
      :aria-disabled="disabled || undefined"
      :aria-invalid="invalid || undefined"
      :aria-label="ariaLabel"
      aria-haspopup="listbox"
      class="hf-multiselect__trigger"
      @click="!disabled && (isOpen ? closePanel(false) : openPanel(0))"
      @keydown="handleKeydown($event, false)"
    >
      <div v-if="display === 'chip' && selectedValues.length > 0" class="hf-multiselect__chips">
        <span
          v-for="(val, i) in selectedValues"
          :key="`${String(val)}-${i}`"
          class="hf-chip hf-chip--removable"
        >
          <span class="hf-chip__label">{{ getLabelForValue(val) }}</span>
          <button
            v-if="!disabled"
            type="button"
            class="hf-chip__remove"
            :aria-label="`Remove ${getLabelForValue(val)}`"
            @click.stop="removeItem(val)"
          >
            ×
          </button>
        </span>
      </div>
      <span v-else class="hf-multiselect__label">{{ displaySummary }}</span>

      <span class="hf-multiselect__actions rk-multiselect__actions">
        <button
          v-if="showClear && selectedValues.length > 0 && !disabled"
          type="button"
          class="hf-multiselect__clear rk-multiselect__clear"
          aria-label="Clear selection"
          @click.stop="clearSelection"
        >
          ×
        </button>
        <span class="hf-multiselect__icon" aria-hidden="true">▼</span>
      </span>
    </div>

    <Teleport to="body" :disabled="!teleport">
      <div
        v-if="isOpen && (options.length > 0 || filter)"
        ref="panelRef"
        tabindex="0"
        :class="[
          'hf-multiselect__panel',
          'rk-multiselect__panel',
          { 'hf-multiselect__panel--portal rk-multiselect__panel--portal': teleport },
        ]"
        @click.stop
        @keydown="handleKeydown($event, false)"
      >
        <div v-if="filter" class="hf-multiselect__filter-container">
          <input
            ref="filterInputRef"
            v-model="filterText"
            type="text"
            role="searchbox"
            class="hf-multiselect__filter"
            :placeholder="filterPlaceholder"
            @click.stop
            @keydown.stop="handleKeydown($event, true)"
          />
        </div>
        <ul
          :id="listboxId"
          role="listbox"
          aria-multiselectable="true"
          class="hf-multiselect__items"
        >
          <li v-if="filteredOptions.length === 0" role="presentation" class="hf-multiselect__empty">
            {{ emptyFilterMessage }}
          </li>
          <li
            v-for="(option, idx) in filteredOptions"
            v-else
            :id="`${listboxId}-opt-${idx}`"
            :key="idx"
            role="option"
            tabindex="-1"
            :aria-selected="isSelected(getOptionValue(option))"
            :class="[
              'hf-multiselect__item',
              {
                'hf-multiselect__item--selected': isSelected(getOptionValue(option)),
                'hf-multiselect__item--focused rk-multiselect__item--focused': activeIndex === idx,
              },
            ]"
            @mouseenter="activeIndex = idx"
            @click="toggleItem(getOptionValue(option))"
            @keydown.enter.prevent.stop="toggleItem(getOptionValue(option))"
            @keydown.space.prevent.stop="toggleItem(getOptionValue(option))"
          >
            <span class="hf-multiselect__checkbox" aria-hidden="true">{{
              isSelected(getOptionValue(option)) ? "✓" : ""
            }}</span>
            <span>{{ getOptionLabel(option) }}</span>
          </li>
        </ul>
      </div>
    </Teleport>
  </div>
</template>
