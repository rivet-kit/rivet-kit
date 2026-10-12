/**
 * Shared state between HfAccordion and its panels/headers/contents, matching
 * PrimeVue 4's Accordion API: the root owns which panel `value`s are open,
 * each panel provides its own `value` to its header and content.
 */
import type { ComputedRef, InjectionKey } from "vue";

export type AccordionValue = string | number;

export interface AccordionContext {
  isOpen: (value: AccordionValue) => boolean;
  toggle: (value: AccordionValue) => void;
}

export interface AccordionPanelContext {
  value: ComputedRef<AccordionValue>;
  open: ComputedRef<boolean>;
  headerId: string;
  contentId: string;
}

export const accordionKey: InjectionKey<AccordionContext> = Symbol("hf-accordion");
export const accordionPanelKey: InjectionKey<AccordionPanelContext> = Symbol("hf-accordion-panel");
