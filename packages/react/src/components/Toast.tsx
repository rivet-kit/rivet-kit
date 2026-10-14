import React, { useEffect, useState } from "react";
import type { BaseToastProps, ToastMessage, ToastSeverity } from "@rivet-kit/core";

export type { ToastMessage, ToastSeverity };

export interface ToastProps extends BaseToastProps {
  className?: string;
}

type ToastListener = (messages: ToastMessage[]) => void;

class ToastStore {
  private messages: ToastMessage[] = [];
  private listeners: Set<ToastListener> = new Set();

  getMessages() {
    return this.messages;
  }

  subscribe(listener: ToastListener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((l) => l([...this.messages]));
  }

  add(message: Partial<ToastMessage> & { summary?: string; detail?: string }) {
    const item: ToastMessage = {
      id: Date.now() + Math.random(),
      severity: message.severity ?? "info",
      summary: message.summary ?? "",
      detail: message.detail ?? "",
      life: message.life ?? 3000,
    };

    this.messages = [...this.messages, item];
    this.notify();

    if (item.life && item.life > 0) {
      setTimeout(() => {
        this.remove(item.id);
      }, item.life);
    }
  }

  remove(id: number) {
    this.messages = this.messages.filter((m) => m.id !== id);
    this.notify();
  }

  clear() {
    this.messages = [];
    this.notify();
  }
}

export const toastStore = new ToastStore();

export function useToast() {
  return {
    add: (msg: Partial<ToastMessage> & { summary?: string; detail?: string }) =>
      toastStore.add(msg),
    clear: () => toastStore.clear(),
  };
}

export interface ToastProps {
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  className?: string;
}

export const Toast: React.FC<ToastProps> = ({ position = "top-right", className = "" }) => {
  const [messages, setMessages] = useState<ToastMessage[]>([]);

  useEffect(() => {
    return toastStore.subscribe(setMessages);
  }, []);

  const posClass =
    position === "top-left"
      ? "top-4 left-4"
      : position === "bottom-right"
        ? "bottom-4 right-4"
        : position === "bottom-left"
          ? "bottom-4 left-4"
          : "top-4 right-4";

  if (messages.length === 0) return null;

  return (
    <div
      className={`fixed z-50 flex flex-col gap-2 max-w-sm w-full ${posClass} ${className}`.trim()}
    >
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`hf-toast p-4 rounded-xl shadow-lg border text-sm flex items-start justify-between gap-3 ${
            msg.severity === "error"
              ? "bg-red-50 border-red-200 text-red-900 dark:bg-red-950 dark:border-red-900 dark:text-red-100"
              : msg.severity === "warn"
                ? "bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-950 dark:border-amber-900 dark:text-amber-100"
                : msg.severity === "success"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-900 dark:bg-emerald-950 dark:border-emerald-900 dark:text-emerald-100"
                  : "bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-950 dark:border-blue-900 dark:text-blue-100"
          }`}
          role="alert"
        >
          <div>
            {msg.summary && <div className="font-bold">{msg.summary}</div>}
            {msg.detail && <div className="text-xs mt-0.5 opacity-90">{msg.detail}</div>}
          </div>
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 bg-transparent border-none cursor-pointer"
            onClick={() => toastStore.remove(msg.id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};

export default Toast;
