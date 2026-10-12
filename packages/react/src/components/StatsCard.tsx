import React from "react";
import HfIcon from "./HfIcon";
import type { IconName } from "../icons/icon.types";

export interface StatsCardProps {
  label: string;
  value: number | string;
  icon?: string;
  color?: "default" | "green" | "amber" | "red";
  highlight?: boolean;
  className?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  label,
  value,
  icon = "chartBar",
  color = "default",
  highlight = false,
  className = "",
}) => {
  const getNormalizedIcon = (): IconName => {
    const raw = (icon ?? "").trim();
    if (!raw) return "chartBar";
    const matches = raw.match(/(?:^|\s)([a-zA-Z][a-zA-Z0-9-]*)$/);
    return (matches ? matches[1] : raw) as IconName;
  };

  const normalizedIcon = getNormalizedIcon();

  const iconColor =
    color === "green"
      ? "#4ade80"
      : color === "amber"
        ? "#fbbf24"
        : color === "red"
          ? "#f87171"
          : "#94a3b8";

  const swatchBg =
    color === "green"
      ? "rgba(34, 197, 94, 0.12)"
      : color === "amber"
        ? "rgba(245, 158, 11, 0.12)"
        : color === "red"
          ? "rgba(239, 68, 68, 0.12)"
          : "rgba(23, 49, 36, 0.06)";

  return (
    <div
      className={`hf-stats-card p-4 rounded-xl border bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm flex items-center gap-3.5 transition-all ${
        highlight
          ? "ring-2 ring-amber-400 border-amber-300 dark:border-amber-500"
          : "border-gray-200 dark:border-gray-800"
      } ${className}`.trim()}
    >
      <div
        className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: swatchBg, color: iconColor }}
      >
        <HfIcon name={normalizedIcon} size={22} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-extrabold text-xl leading-tight text-gray-900 dark:text-gray-50 truncate">
          {value}
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-400 font-medium truncate mt-0.5">
          {label}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
