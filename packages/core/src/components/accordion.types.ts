export type AccordionValue = string | number;

export interface BaseAccordionProps {
  value?: AccordionValue | AccordionValue[];
  multiple?: boolean;
}

export interface BaseAccordionPanelProps {
  value: AccordionValue;
  disabled?: boolean;
}

export interface BaseAccordionHeaderProps {}

export interface BaseAccordionContentProps {}
