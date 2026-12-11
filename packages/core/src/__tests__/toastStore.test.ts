import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createToastStore } from "../utils/toastStore";

describe("createToastStore", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("adds items with monotonic IDs, notifies subscribers, and auto-dismisses after life", () => {
    const store = createToastStore();
    const snapshots: number[] = [];
    const unsubscribe = store.subscribe((items) => snapshots.push(items.length));

    const id1 = store.add({ summary: "Saved" });
    const id2 = store.add({ summary: "Sticky", severity: "warn", closable: false, life: 0 });
    expect(id2).toBe(id1 + 1);
    expect(store.getItems()).toHaveLength(2);
    expect(store.getItems()[0].severity).toBe("info");
    expect(store.getItems()[0].closable).toBe(true);
    expect(store.getItems()[1].closable).toBe(false);

    // Late subscriber immediately receives current items snapshot (not empty array)
    const lateListener = vi.fn();
    const unsubLate = store.subscribe(lateListener);
    expect(lateListener).toHaveBeenCalledTimes(1);
    expect(lateListener.mock.calls[0][0]).toHaveLength(2);
    unsubLate();

    // Advancing 0ms should NOT dismiss life:0 sticky toast
    vi.advanceTimersByTime(0);
    expect(store.getItems()).toHaveLength(2);

    vi.advanceTimersByTime(3500);
    expect(store.getItems()).toHaveLength(1);
    expect(store.getItems()[0].id).toBe(id2);

    // Removing an unknown ID must not notify subscribers
    const removeListener = vi.fn();
    store.subscribe(removeListener);
    store.remove(9999);
    expect(removeListener).toHaveBeenCalledTimes(1);

    unsubscribe();
    store.remove(id2);
    expect(store.getItems()).toHaveLength(0);
    expect(snapshots).toEqual([0, 1, 2, 1]);
  });

  it("pauses and resumes specific toasts, notifies subscribers, and ignores sticky toasts", () => {
    const store = createToastStore();
    const id1 = store.add({ summary: "First", life: 1000 });
    const id2 = store.add({ summary: "Second", life: 1000 });
    const stickyId = store.add({ summary: "Sticky", life: 0 });
    const listener = vi.fn();
    store.subscribe(listener);
    listener.mockClear();

    // Pausing sticky (remaining === 0) must be a no-op
    store.pause(stickyId);
    expect(store.getItems()[2].paused).toBe(false);
    expect(listener).not.toHaveBeenCalled();

    vi.advanceTimersByTime(400);
    // Pause specifically id2 (not id1!)
    store.pause(id2);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(store.getItems().find((i) => i.id === id1)?.paused).toBe(false);
    expect(store.getItems().find((i) => i.id === id2)?.paused).toBe(true);
    store.pause(id2); // idempotent
    store.pause(999); // unknown id
    expect(listener).toHaveBeenCalledTimes(1);

    // id1 auto-dismisses while id2 stays paused
    vi.advanceTimersByTime(700);
    expect(store.getItems().map((i) => i.id)).toEqual([id2, stickyId]);

    listener.mockClear();
    store.resume(999); // unknown id
    store.resume(id2);
    expect(listener).toHaveBeenCalledTimes(1);
    store.resume(id2); // idempotent when already running
    expect(listener).toHaveBeenCalledTimes(1);
    expect(store.getItems().find((i) => i.id === id2)?.paused).toBe(false);

    vi.advanceTimersByTime(599);
    expect(store.getItems().map((i) => i.id)).toEqual([id2, stickyId]);
    vi.advanceTimersByTime(2);
    expect(store.getItems().map((i) => i.id)).toEqual([stickyId]);
  });

  it("clears all active timers and items, notifies subscribers, and cancels pending timers", () => {
    const store = createToastStore();
    const listener = vi.fn();
    store.subscribe(listener);
    store.clear();
    expect(listener).toHaveBeenCalledTimes(1);

    const id1 = store.add({ summary: "One", life: 5000 });
    store.add({ summary: "Two", life: 0 });
    const clearTimeoutSpy = vi.spyOn(globalThis, "clearTimeout");
    listener.mockClear();
    store.clear();
    expect(store.getItems()).toHaveLength(0);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenCalledWith([]);
    expect(clearTimeoutSpy).toHaveBeenCalled();

    // Removing an active toast also clears its timer
    clearTimeoutSpy.mockClear();
    const id3 = store.add({ summary: "Three", life: 5000 });
    store.remove(id3);
    expect(clearTimeoutSpy).toHaveBeenCalledTimes(1);
    expect(id3).toBeGreaterThan(id1);
    clearTimeoutSpy.mockRestore();
  });

  it("handles pause/resume when remaining time is already zero", () => {
    const store = createToastStore();
    const id = store.add({ summary: "Short", life: 100 });
    vi.setSystemTime(Date.now() + 200);
    store.pause(id);
    expect(store.getItems()[0].remaining).toBe(0);
    store.resume(id);
    vi.advanceTimersByTime(1000);
    expect(store.getItems()).toHaveLength(1);
    store.clear();
  });
});
