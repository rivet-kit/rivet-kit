import React from "react";
import type { BaseToggleSwitchProps } from "@rivet-kit/core";

export interface ToggleSwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange">, BaseToggleSwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked = false,
  onChange,
  disabled = false,
  className = "",
  style,
  onClick,
  ...rest
}) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    onChange?.(!checked);
    onClick?.(e);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      className={`hf-toggle-switch ${checked ? "hf-toggle-switch--active" : ""} ${className}`.trim()}
      onClick={handleClick}
      style={style}
      {...rest}
    >
      <span className="hf-toggle-switch__thumb" />
    </button>
  );
};

export default ToggleSwitch;
