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

export const Toast: React.FC<ToastProps> = ({ position = "top-right", className = "" }) => {
  const [messages, setMessages] = useState<ToastMessage[]>([]);

  useEffect(() => {
    return toastStore.subscribe(setMessages);
  }, []);

  if (messages.length === 0) return null;

  return (
    <div className={`hf-toast-container hf-toast-container--${position} ${className}`.trim()}>
      {messages.map((msg) => (
        <div key={msg.id} className={`hf-toast-item hf-toast-item--${msg.severity}`} role="alert">
          <div className="hf-toast-content">
            {msg.summary && <div className="hf-toast-title">{msg.summary}</div>}
            {msg.detail && <div className="hf-toast-detail">{msg.detail}</div>}
          </div>
          <button
            type="button"
            aria-label="Close"
            className="hf-toast-close"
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
