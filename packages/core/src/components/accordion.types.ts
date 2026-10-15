/**
 * Identifier value assigned to individual accordion panels.
 */
export type AccordionValue = string | number;

/**
 * Root container contract for Accordion primitives across all framework adapters.
 */
export interface BaseAccordionProps {
  /**
   * Currently expanded panel value (single string/number or array of values when multiple is true).
   */
  value?: AccordionValue | AccordionValue[];
  /**
   * Whether multiple accordion panels can remain open concurrently.
   * @default false
   */
  multiple?: boolean;
}

/**
 * Sub-panel item container within an Accordion.
 */
export interface BaseAccordionPanelProps {
  /**
   * Unique identifier value matching the root Accordion `value`.
   */
  value: AccordionValue;
  /**
   * Whether this individual panel is disabled and cannot be expanded.
   * @default false
   */
  disabled?: boolean;
}

/**
 * Interactive header button for an AccordionPanel.
 */
export interface BaseAccordionHeaderProps {}

/**
 * Collapsible content region for an AccordionPanel.
 */
export interface BaseAccordionContentProps {}
