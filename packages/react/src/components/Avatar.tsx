import React from "react";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  icon?: string;
  image?: string;
  size?: "normal" | "large" | "xlarge";
  shape?: "square" | "circle";
}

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
  const sizeClasses =
    size === "large"
      ? "w-12 h-12 text-base"
      : size === "xlarge"
        ? "w-16 h-16 text-xl"
        : "w-8 h-8 text-xs";

  const shapeClass = shape === "circle" ? "rounded-full" : "rounded-lg";

  const classNames = [
    "hf-avatar rk-avatar p-avatar inline-flex items-center justify-center font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200 overflow-hidden",
    sizeClasses,
    shapeClass,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classNames} {...rest}>
      {image ? (
        <img src={image} alt="" className="w-full h-full object-cover" />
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
