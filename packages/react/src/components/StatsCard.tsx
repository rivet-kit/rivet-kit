import React from "react";
import type { BaseStatsCardProps } from "@rivet-kit/core";
import HfIcon from "./HfIcon";
import type { IconName } from "../icons/icon.types";

export interface StatsCardProps extends BaseStatsCardProps {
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
      className={`hf-stats-card rk-stats-card ${highlight ? "hf-stats-card--highlight" : ""} ${className}`.trim()}
    >
      <div className="hf-stats-card__header">
        <div
          className="hf-stats-card__icon"
          style={{ backgroundColor: swatchBg, color: iconColor }}
        >
          <HfIcon name={normalizedIcon} size={22} />
        </div>
      </div>
      <div className="hf-stats-card__value">{value}</div>
      <div className="hf-stats-card__label">{label}</div>
    </div>
  );
};

export default StatsCard;
