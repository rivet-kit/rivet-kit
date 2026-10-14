export type InputMode =
  | "none"
  | "text"
  | "tel"
  | "url"
  | "email"
  | "numeric"
  | "decimal"
  | "search";

export interface BaseInputTextProps {
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  autocomplete?: string;
  inputmode?: InputMode;
  size?: "small" | "large" | string;
  invalid?: boolean;
}
