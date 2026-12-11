import React, { useEffect, useState } from "react";
import type { BaseToastProps, ToastMessage, ToastSeverity } from "@rivet-kit/core";

export type { ToastMessage, ToastSeverity };

export interface ToastProps extends BaseToastProps {
  className?: string;
}

type ToastListener = (messages: ToastMessage[]) => void;

interface ActiveToastEntry {
  id: number;
  item: ToastMessage;
  startTime: number;
  remainingTime: number;
  timerId: ReturnType<typeof setTimeout> | null;
  isPaused: boolean;
}

class ToastStore {
  private messages: ToastMessage[] = [];
  private listeners: Set<ToastListener> = new Set();
  private activeToasts: Map<number, ActiveToastEntry> = new Map();

  private nextId = 1;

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
    const id = this.nextId++;
    const life = message.life ?? 3000;
    const item: ToastMessage = {
      id,
      severity: message.severity ?? "info",
      summary: message.summary ?? "",
      detail: message.detail ?? "",
      life,
    };

    let timerId: ReturnType<typeof setTimeout> | null = null;
    if (life > 0) {
      timerId = setTimeout(() => {
        this.remove(id);
      }, life);
    }

    this.activeToasts.set(id, {
      id,
      item,
      startTime: Date.now(),
      remainingTime: life,
      timerId,
      isPaused: false,
    });

    this.messages = [...this.messages, item];
    this.notify();
    return id;
  }

  pause(id: number) {
    const entry = this.activeToasts.get(id);
    if (!entry || entry.isPaused || !entry.timerId) return;

    clearTimeout(entry.timerId);
    entry.timerId = null;
    const elapsed = Date.now() - entry.startTime;
    entry.remainingTime = Math.max(0, entry.remainingTime - elapsed);
    entry.isPaused = true;
  }

  resume(id: number) {
    const entry = this.activeToasts.get(id);
    if (!entry || !entry.isPaused) return;

    if (entry.remainingTime > 0) {
      entry.startTime = Date.now();
      entry.isPaused = false;
      entry.timerId = setTimeout(() => {
        this.remove(id);
      }, entry.remainingTime);
    } else {
      this.remove(id);
    }
  }

  remove(id: number) {
    const entry = this.activeToasts.get(id);
    if (entry?.timerId) {
      clearTimeout(entry.timerId);
    }
    this.activeToasts.delete(id);
    this.messages = this.messages.filter((m) => m.id !== id);
    this.notify();
  }

  clear() {
    for (const entry of this.activeToasts.values()) {
      if (entry.timerId) {
        clearTimeout(entry.timerId);
      }
    }
    this.activeToasts.clear();
    this.messages = [];
    this.notify();
  }
}

export const toastStore = new ToastStore();

export function useToast() {
  return {
    add: (msg: Partial<ToastMessage> & { summary?: string; detail?: string }) =>
      toastStore.add(msg),
    remove: (id: number) => toastStore.remove(id),
    pause: (id: number) => toastStore.pause(id),
    resume: (id: number) => toastStore.resume(id),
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
    <div
      className={`hf-toast-container hf-toast-container--${position} ${className}`.trim()}
      aria-live="polite"
      aria-atomic="true"
    >
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`hf-toast-item hf-toast hf-toast-item--${msg.severity}`}
          role="alert"
          onMouseEnter={() => toastStore.pause(msg.id)}
          onMouseLeave={() => toastStore.resume(msg.id)}
        >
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
