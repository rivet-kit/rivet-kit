export interface BaseKnobProps {
  min?: number;
  max?: number;
  step?: number;
  size?: number;
  strokeWidth?: number;
  valueColor?: string;
  rangeColor?: string;
  textColor?: string;
  valueTemplate?: string;
  disabled?: boolean;
  readonly?: boolean;
}
