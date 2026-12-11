import type { ToastMessage } from "@rivet-kit/core";

export type ToastListener = (messages: ToastMessage[]) => void;

interface ActiveToastEntry {
  id: number;
  startTime: number;
  remainingTime: number;
  timerId: ReturnType<typeof setTimeout> | null;
  isPaused: boolean;
}

class ToastStore {
  private nextId = 1;
  private messages: ToastMessage[] = [];
  private listeners = new Set<ToastListener>();
  private activeToasts = new Map<number, ActiveToastEntry>();

  getMessages(): ToastMessage[] {
    return this.messages;
  }

  subscribe(listener: ToastListener): () => void {
    this.listeners.add(listener);
    listener([...this.messages]);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    const snapshot = [...this.messages];
    this.listeners.forEach((listener) => listener(snapshot));
  }

  add(message: Partial<ToastMessage> & { summary?: string; detail?: string }): number {
    const id = this.nextId++;
    const life = message.life ?? 3000;
    const item: ToastMessage = {
      id,
      severity: message.severity ?? "info",
      summary: message.summary ?? "",
      detail: message.detail ?? "",
      life,
    };

    const timerId =
      life > 0
        ? setTimeout(() => {
            this.remove(id);
          }, life)
        : null;

    this.activeToasts.set(id, {
      id,
      startTime: Date.now(),
      remainingTime: life,
      timerId,
      isPaused: false,
    });

    this.messages = [...this.messages, item];
    this.notify();
    return id;
  }

  pause(id: number): void {
    const entry = this.activeToasts.get(id);
    if (!entry || entry.isPaused || !entry.timerId) return;
    clearTimeout(entry.timerId);
    entry.timerId = null;
    entry.remainingTime = Math.max(0, entry.remainingTime - (Date.now() - entry.startTime));
    entry.isPaused = true;
  }

  resume(id: number): void {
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

  remove(id: number): void {
    const entry = this.activeToasts.get(id);
    if (entry?.timerId) {
      clearTimeout(entry.timerId);
    }
    this.activeToasts.delete(id);
    this.messages = this.messages.filter((m) => m.id !== id);
    this.notify();
  }

  clear(): void {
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
