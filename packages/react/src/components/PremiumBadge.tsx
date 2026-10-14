import React from "react";
import type { BasePremiumBadgeProps } from "@rivet-kit/core";
import HfIcon from "./HfIcon";

export interface PremiumBadgeProps extends BasePremiumBadgeProps {
  className?: string;
}

export const PremiumBadge: React.FC<PremiumBadgeProps> = ({ isPremium, className = "" }) => {
  if (!isPremium) return null;

  return (
    <span
      className={`bg-amber-500/15 text-amber-300 border border-amber-500/25 text-xs font-medium px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 ${className}`.trim()}
    >
      <HfIcon name="crown" size="0.75rem" />
      Premium
    </span>
  );
};

export default PremiumBadge;
