import type { AccordionValue, BaseAccordionPanelProps, BaseAccordionProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { For, Show, createContext, createSignal, useContext } from "solid-js";

export type { AccordionValue };

export interface AccordionItem {
  value: AccordionValue;
  header: string;
  content?: string;
  disabled?: boolean;
}

export interface AccordionContextType {
  isOpen: (value: AccordionValue) => boolean;
  toggle: (value: AccordionValue) => void;
}

export interface AccordionPanelContextType {
  value: () => AccordionValue;
  open: () => boolean;
}

export const AccordionContext = createContext<AccordionContextType>();
export const AccordionPanelContext = createContext<AccordionPanelContextType>();

export const useAccordion = () => useContext(AccordionContext);
export const useAccordionPanel = () => useContext(AccordionPanelContext);

export interface AccordionProps extends BaseAccordionProps {
  items?: AccordionItem[];
  onValueChange?: (value: AccordionValue | AccordionValue[]) => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

/**
 * Collapsible accordion container supporting single or multiple expanded panels via `items` prop or compound sub-components.
 */
export const Accordion: Component<AccordionProps> = (props) => {
  const [internalValue, setInternalValue] = createSignal<AccordionValue[]>([]);

  const activeValues = (): AccordionValue[] => {
    if (Array.isArray(props.value)) return props.value;
    if (props.value !== undefined) return [props.value];
    return internalValue();
  };

  const isOpen = (val: AccordionValue) => activeValues().includes(val);

  const toggle = (val: AccordionValue) => {
    const current = activeValues();
    let next: AccordionValue[];
    if (props.multiple) {
      next = current.includes(val) ? current.filter((v) => v !== val) : [...current, val];
    } else {
      next = current.includes(val) ? [] : [val];
    }
    setInternalValue(next);
    props.onValueChange?.(props.multiple ? next : (next[0] ?? ""));
  };

  return (
    <AccordionContext.Provider value={{ isOpen, toggle }}>
      <div class={`hf-accordion rk-accordion ${props.className || props.class || ""}`.trim()}>
        <Show when={props.items && props.items.length > 0}>
          <For each={props.items}>
            {(item) => (
              <AccordionPanel value={item.value}>
                <AccordionHeader disabled={item.disabled}>{item.header}</AccordionHeader>
                <AccordionContent>{item.content}</AccordionContent>
              </AccordionPanel>
            )}
          </For>
        </Show>
        {props.children}
      </div>
    </AccordionContext.Provider>
  );
};

export interface AccordionPanelProps extends BaseAccordionPanelProps {
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export const AccordionPanel: Component<AccordionPanelProps> = (props) => {
  const ctx = useAccordion();
  const open = () => (ctx ? ctx.isOpen(props.value) : false);

  return (
    <AccordionPanelContext.Provider value={{ value: () => props.value, open }}>
      <div
        class={`hf-accordion-panel hf-accordion-item ${open() ? "hf-accordion-panel--open hf-accordion-item--expanded" : ""} ${props.className || props.class || ""}`.trim()}
        data-state={open() ? "open" : "closed"}
      >
        {props.children}
      </div>
    </AccordionPanelContext.Provider>
  );
};

export const AccordionHeader: Component<{
  disabled?: boolean;
  class?: string;
  className?: string;
  children?: JSX.Element;
}> = (props) => {
  const accordion = useAccordion();
  const panel = useAccordionPanel();

  const handleClick = () => {
    if (!props.disabled && accordion && panel) {
      accordion.toggle(panel.value());
    }
  };

  return (
    <button
      type="button"
      disabled={props.disabled}
      id={panel ? `accordion-header-${panel.value()}` : undefined}
      aria-expanded={panel ? panel.open() : false}
      aria-controls={panel ? `accordion-content-${panel.value()}` : undefined}
      class={`hf-accordion-header hf-accordion-trigger ${props.className || props.class || ""}`.trim()}
      onClick={handleClick}
    >
      <span>{props.children}</span>
      <span class="hf-accordion-chevron" aria-hidden="true">
        ▼
      </span>
    </button>
  );
};

export const AccordionContent: Component<{
  class?: string;
  className?: string;
  children?: JSX.Element;
}> = (props) => {
  const panel = useAccordionPanel();

  return (
    <Show when={panel?.open()}>
      <div
        role="region"
        id={panel ? `accordion-content-${panel.value()}` : undefined}
        aria-labelledby={panel ? `accordion-header-${panel.value()}` : undefined}
        class={`hf-accordion-content ${props.className || props.class || ""}`.trim()}
      >
        {props.children}
      </div>
    </Show>
  );
};

export const RkAccordion = Accordion;
export default Accordion;
