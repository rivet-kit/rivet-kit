import React from "react";
import type { BaseTextareaProps } from "@rivet-kit/core";

export interface TextareaProps
  extends
    Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "rows" | "cols">,
    BaseTextareaProps {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = "", rows = 3, readOnly, ...rest }, ref) => {
    const resolvedReadOnly =
      readOnly ?? (rest.value !== undefined && rest.onChange === undefined ? true : undefined);

    return (
      <textarea
        ref={ref}
        rows={rows}
        readOnly={resolvedReadOnly}
        className={`hf-input hf-textarea ${className}`.trim()}
        {...rest}
      />
    );
  },
);

Textarea.displayName = "Textarea";
export default Textarea;
