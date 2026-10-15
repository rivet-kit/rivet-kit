import type { ComponentSeverity } from "../theme/theme.types";

export type ToastSeverity = ComponentSeverity | "error";

export interface ToastMessage {
  id: number;
  severity: ToastSeverity;
  summary?: string;
  detail?: string;
  life?: number;
}

export interface BaseToastProps {
  position?:
    | "top-right"
    | "top-left"
    | "bottom-right"
    | "bottom-left"
    | "top-center"
    | "bottom-center"
    | "center";
}
