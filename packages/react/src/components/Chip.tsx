import React from "react";

export interface ChipProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  icon?: string;
  image?: string;
  removable?: boolean;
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
      className={`rk-chip p-chip hf-chip inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-full text-xs font-medium ${className}`.trim()}
      {...rest}
    >
      {image && <img src={image} className="w-4 h-4 rounded-full" alt="" />}
      {!image && icon && <i className={icon} />}
      <span>{children ?? label}</span>
      {removable && (
        <button
          type="button"
          className="hover:text-red-500 ml-0.5 cursor-pointer bg-transparent border-none p-0 text-current leading-none"
          onClick={onRemove}
        >
          ×
        </button>
      )}
    </div>
  );
};

export default Chip;
