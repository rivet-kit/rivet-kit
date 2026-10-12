import React from "react";

export interface KnobProps {
  value?: number;
  min?: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  valueColor?: string;
  rangeColor?: string;
  className?: string;
}

export const Knob: React.FC<KnobProps> = ({
  value = 0,
  min = 0,
  max = 100,
  size = 100,
  strokeWidth = 14,
  valueColor = "var(--color-primary, #3a9153)",
  rangeColor = "rgba(23, 49, 36, 0.12)",
  className = "",
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.min(Math.max((value - min) / (max - min), 0), 1);
  const strokeDashoffset = circumference - percentage * circumference;

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`.trim()}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={rangeColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={valueColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <span className="absolute font-bold text-sm text-gray-800 dark:text-gray-100">{value}</span>
    </div>
  );
};

export default Knob;
