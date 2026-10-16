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
      <div className={`hf-accordion ${className}`.trim()}>{children}</div>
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
      <div
        className={`hf-accordion-item ${open ? "hf-accordion-item--expanded" : ""} ${className}`.trim()}
        data-state={open ? "open" : "closed"}
      >
        {children}
      </div>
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const root = e.currentTarget.closest(".hf-accordion");
    if (!root) return;
    const headers = Array.from(
      root.querySelectorAll<HTMLButtonElement>(".hf-accordion-trigger:not([disabled])"),
    );
    const idx = headers.indexOf(e.currentTarget);
    if (idx === -1) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = headers[(idx + 1) % headers.length];
      next?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = headers[(idx - 1 + headers.length) % headers.length];
      prev?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      headers[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      headers[headers.length - 1]?.focus();
    }
  };

  return (
    <button
      type="button"
      id={panel ? `accordion-header-${panel.value}` : undefined}
      aria-expanded={panel?.open}
      aria-controls={panel ? `accordion-content-${panel.value}` : undefined}
      onKeyDown={handleKeyDown}
      className={`hf-accordion-header hf-accordion-trigger ${className}`.trim()}
      onClick={handleClick}
    >
      <span>{children}</span>
      <span className="hf-accordion-chevron" aria-hidden="true">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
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
      role="region"
      id={panel ? `accordion-content-${panel.value}` : undefined}
      aria-labelledby={panel ? `accordion-header-${panel.value}` : undefined}
      className={`hf-accordion-content ${className}`.trim()}
    >
      {children}
    </div>
  );
};

export default Accordion;
