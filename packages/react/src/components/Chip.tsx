import React from "react";
import type { BaseChipProps } from "@rivet-kit/core";

export interface ChipProps extends React.HTMLAttributes<HTMLDivElement>, BaseChipProps {
  onRemove?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export const Chip: React.FC<ChipProps> = ({
  label = "",
  icon,
  image,
  removable = false,
  onRemove,
  className = "",
  children,
  ...rest
}) => {
  return (
    <div
      className={`hf-chip rk-chip ${removable ? "hf-chip--removable" : ""} ${className}`.trim()}
      {...rest}
    >
      {image && <img src={image} className="hf-chip__image" alt="" />}
      {!image && icon && <i className={icon} />}
      <span className="hf-chip__label">{children ?? label}</span>
      {removable && (
        <button type="button" aria-label="Remove" className="hf-chip__remove" onClick={onRemove}>
          ×
        </button>
      )}
    </div>
  );
};

export default Chip;
