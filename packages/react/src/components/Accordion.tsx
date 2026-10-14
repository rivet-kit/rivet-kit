import React, { createContext, useContext, useState } from "react";
import type { AccordionValue, BaseAccordionProps, BaseAccordionPanelProps } from "@rivet-kit/core";

export type { AccordionValue };

export interface AccordionContextType {
  isOpen: (value: AccordionValue) => boolean;
  toggle: (value: AccordionValue) => void;
}

export interface AccordionPanelContextType {
  value: AccordionValue;
  open: boolean;
}

export const AccordionContext = createContext<AccordionContextType | null>(null);
export const AccordionPanelContext = createContext<AccordionPanelContextType | null>(null);

export const useAccordion = () => useContext(AccordionContext);
export const useAccordionPanel = () => useContext(AccordionPanelContext);

export interface AccordionProps extends BaseAccordionProps {
  onValueChange?: (value: AccordionValue | AccordionValue[]) => void;
  className?: string;
  children?: React.ReactNode;
}

export const Accordion: React.FC<AccordionProps> = ({
  value: controlledValue,
  multiple = false,
  onValueChange,
  className = "",
  children,
}) => {
  const [internalValue, setInternalValue] = useState<AccordionValue[]>([]);

  const activeValues: AccordionValue[] = Array.isArray(controlledValue)
    ? controlledValue
    : controlledValue !== undefined
      ? [controlledValue]
      : internalValue;

  const isOpen = (val: AccordionValue) => activeValues.includes(val);

  const toggle = (val: AccordionValue) => {
    let next: AccordionValue[];
    if (multiple) {
      next = activeValues.includes(val)
        ? activeValues.filter((v) => v !== val)
        : [...activeValues, val];
    } else {
      next = activeValues.includes(val) ? [] : [val];
    }

    setInternalValue(next);
    onValueChange?.(multiple ? next : (next[0] ?? ""));
  };

  return (
    <AccordionContext.Provider value={{ isOpen, toggle }}>
      <div
        className={`hf-accordion divide-y divide-gray-200 dark:divide-gray-800 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden ${className}`.trim()}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
};

export interface AccordionPanelProps extends BaseAccordionPanelProps {
  className?: string;
  children?: React.ReactNode;
}

export const AccordionPanel: React.FC<AccordionPanelProps> = ({
  value,
  className = "",
  children,
}) => {
  const ctx = useAccordion();
  const open = ctx ? ctx.isOpen(value) : false;

  return (
    <AccordionPanelContext.Provider value={{ value, open }}>
      <div className={`hf-accordion-panel ${className}`.trim()}>{children}</div>
    </AccordionPanelContext.Provider>
  );
};

export const AccordionHeader: React.FC<{ className?: string; children?: React.ReactNode }> = ({
  className = "",
  children,
}) => {
  const accordion = useAccordion();
  const panel = useAccordionPanel();

  const handleClick = () => {
    if (accordion && panel) {
      accordion.toggle(panel.value);
    }
  };

  return (
    <button
      type="button"
      className={`hf-accordion-header w-full flex items-center justify-between p-4 font-semibold text-sm text-left bg-gray-50/50 dark:bg-gray-800/40 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer border-none ${className}`.trim()}
      onClick={handleClick}
    >
      <span>{children}</span>
      <span className="text-xs text-gray-500 transition-transform duration-200">
        {panel?.open ? "▲" : "▼"}
      </span>
    </button>
  );
};

export const AccordionContent: React.FC<{ className?: string; children?: React.ReactNode }> = ({
  className = "",
  children,
}) => {
  const panel = useAccordionPanel();
  if (!panel?.open) return null;

  return (
    <div
      className={`hf-accordion-content p-4 text-sm bg-white dark:bg-gray-900 ${className}`.trim()}
    >
      {children}
    </div>
  );
};

export default Accordion;
