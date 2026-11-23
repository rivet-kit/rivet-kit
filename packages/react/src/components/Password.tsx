import React, { useState } from "react";
import type { BasePasswordProps } from "@rivet-kit/core";
import HfIcon from "./HfIcon";

export interface PasswordProps
  extends React.InputHTMLAttributes<HTMLInputElement>, BasePasswordProps {}

export const Password = React.forwardRef<HTMLInputElement, PasswordProps>(
  ({ toggleMask = true, className = "", disabled, readOnly, ...rest }, ref) => {
    const [visible, setVisible] = useState(false);
    const resolvedReadOnly =
      readOnly ?? (rest.value !== undefined && rest.onChange === undefined ? true : undefined);

    return (
      <div className={`hf-password ${className}`.trim()}>
        <input
          ref={ref}
          type={visible ? "text" : "password"}
          disabled={disabled}
          readOnly={resolvedReadOnly}
          className="hf-input hf-password__input"
          {...rest}
        />
        {toggleMask && (
          <button
            type="button"
            tabIndex={-1}
            disabled={disabled}
            aria-label={visible ? "Hide password" : "Show password"}
            className="hf-password__toggle"
            onClick={() => setVisible((prev) => !prev)}
          >
            <HfIcon name={visible ? "eye" : "lock"} size={16} />
          </button>
        )}
      </div>
    );
  },
);

Password.displayName = "Password";
export default Password;
