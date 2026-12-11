import type { ToastMessage } from "../components/toast.types";

/**
 * Input payload accepted when pushing a new notification into a toast store.
 */
export interface CoreToastInput {
  severity?: ToastMessage["severity"];
  summary?: string;
  detail?: string;
  life?: number;
  closable?: boolean;
}

/**
 * Runtime toast entry managed by a Rivet Kit toast store instance.
 */
export interface CoreToastItem extends ToastMessage {
  id: number;
  closable: boolean;
  createdAt: number;
  remaining: number;
  paused: boolean;
}

/**
 * Listener invoked whenever the toast list changes.
 */
export type ToastStoreListener = (items: CoreToastItem[]) => void;

/**
 * Framework-agnostic toast store contract supporting SSR-isolated instances.
 */
export interface CoreToastStore {
  add: (message: CoreToastInput) => number;
  remove: (id: number) => void;
  pause: (id: number) => void;
  resume: (id: number) => void;
  clear: () => void;
  getItems: () => CoreToastItem[];
  subscribe: (listener: ToastStoreListener) => () => void;
}

/**
 * Creates a framework-agnostic toast store with deterministic monotonic IDs,
 * auto-dismiss timers, and hover pause/resume support.
 */
export function createToastStore(): CoreToastStore {
  let nextId = 1;
  let items: CoreToastItem[] = [];
  const timers = new Map<number, ReturnType<typeof setTimeout>>();
  const listeners = new Set<ToastStoreListener>();

  const notify = () => {
    const snapshot = [...items];
    for (const listener of listeners) {
      listener(snapshot);
    }
  };

  const clearTimer = (id: number) => {
    const timer = timers.get(id);
    if (timer !== undefined) {
      clearTimeout(timer);
      timers.delete(id);
    }
  };

  const remove = (id: number) => {
    clearTimer(id);
    const next = items.filter((item) => item.id !== id);
    if (next.length !== items.length) {
      items = next;
      notify();
    }
  };

  const scheduleDismiss = (id: number, delay: number) => {
    clearTimer(id);
    if (delay > 0) {
      timers.set(
        id,
        setTimeout(() => remove(id), delay),
      );
    }
  };

  const add = (message: CoreToastInput): number => {
    const id = nextId++;
    const life = message.life ?? 3500;
    const item: CoreToastItem = {
      ...message,
      severity: message.severity ?? "info",
      closable: message.closable ?? true,
      life,
      id,
      createdAt: Date.now(),
      remaining: life,
      paused: false,
    };
    items = [...items, item];
    notify();
    if (life > 0) {
      scheduleDismiss(id, life);
    }
    return id;
  };

  const pause = (id: number) => {
    const target = items.find((item) => item.id === id);
    if (!target || target.paused || target.remaining <= 0) return;
    clearTimer(id);
    const elapsed = Date.now() - target.createdAt;
    target.remaining = Math.max(0, target.remaining - elapsed);
    target.paused = true;
    notify();
  };

  const resume = (id: number) => {
    const target = items.find((item) => item.id === id);
    if (!target || !target.paused) return;
    target.paused = false;
    target.createdAt = Date.now();
    notify();
    if (target.remaining > 0) {
      scheduleDismiss(id, target.remaining);
    }
  };

  const clear = () => {
    for (const id of timers.keys()) {
      clearTimer(id);
    }
    if (items.length > 0) {
      items = [];
      notify();
    }
  };

  const getItems = () => [...items];

  const subscribe = (listener: ToastStoreListener) => {
    listeners.add(listener);
    listener([...items]);
    return () => {
      listeners.delete(listener);
    };
  };

  return { add, remove, pause, resume, clear, getItems, subscribe };
}
