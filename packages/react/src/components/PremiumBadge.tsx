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
      className={`hf-premium-badge rk-premium-badge ${className}`.trim()}
    >
      <HfIcon name="crown" size="0.75rem" />
      Premium
    </span>
  );
};

export default PremiumBadge;
