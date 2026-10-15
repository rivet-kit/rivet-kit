import React from "react";
import type { BaseAvatarProps } from "@rivet-kit/core";

export interface AvatarProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "size">, BaseAvatarProps {}

export const Avatar: React.FC<AvatarProps> = ({
  label,
  icon,
  image,
  size = "normal",
  shape = "circle",
  className = "",
  children,
  ...rest
}) => {
  const sizeClass = size ? `hf-avatar--${size}` : "";
  const shapeClass = shape ? `hf-avatar--${shape}` : "";

  const classNames = ["hf-avatar", "rk-avatar", sizeClass, shapeClass, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classNames} {...rest}>
      {image ? (
        <img src={image} alt="" className="hf-avatar-image" />
      ) : icon ? (
        <i className={icon} />
      ) : children ? (
        children
      ) : (
        (label?.slice(0, 2).toUpperCase() ?? "HF")
      )}
    </div>
  );
};

export default Avatar;
