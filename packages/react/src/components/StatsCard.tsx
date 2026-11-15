import React from "react";
import type { BaseStatsCardProps } from "@rivet-kit/core";
import HfIcon from "./HfIcon";
import type { IconName } from "../icons/icon.types";

export interface StatsCardProps extends BaseStatsCardProps {
  className?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  label,
  title,
  value,
  icon = "chartBar",
  color = "default",
  highlight = false,
  change,
  changeDirection = "neutral",
  help,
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
      className={`hf-stats-card rk-stats-card ${highlight ? "hf-stats-card--highlight rk-stats-card--highlight" : ""} ${className}`.trim()}
    >
      <div className="hf-stats-card__header rk-stats-card__header">
        <div
          className="hf-stats-card__icon rk-stats-card__icon"
          style={{ backgroundColor: swatchBg, color: iconColor }}
        >
          <HfIcon name={normalizedIcon} size={22} />
        </div>
        {change !== undefined && (
          <span
            className={`hf-stats-card__change rk-stats-card__change ${
              changeDirection === "positive"
                ? "hf-stats-card__change--positive rk-stats-card__change--positive"
                : changeDirection === "negative"
                  ? "hf-stats-card__change--negative rk-stats-card__change--negative"
                  : ""
            }`.trim()}
          >
            {change}
          </span>
        )}
      </div>
      <div className="hf-stats-card__value rk-stats-card__value">{value}</div>
      <div className="hf-stats-card__label rk-stats-card__label">{label ?? title}</div>
      {help && <div className="hf-stats-card__help rk-stats-card__help">{help}</div>}
    </div>
  );
};

export default StatsCard;
