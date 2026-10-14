export interface BaseInputNumberProps {
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  disabled?: boolean;
  size?: "small" | "large" | string;
  invalid?: boolean;
}
