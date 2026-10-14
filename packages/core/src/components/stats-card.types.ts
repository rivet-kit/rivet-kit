export interface BaseStatsCardProps {
  label: string;
  value: number | string;
  icon?: string;
  color?: "default" | "green" | "amber" | "red";
  highlight?: boolean;
}
