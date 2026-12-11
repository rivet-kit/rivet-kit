// @vitest-environment happy-dom
import { describe, it, expect, beforeEach } from "vitest";
import {
  lockBodyScroll,
  unlockBodyScroll,
  getScrollLockCount,
  resetBodyScrollLock,
} from "../utils/scrollLock";
import { trapFocus, initFocus, restoreFocus } from "../utils/focusTrap";

describe("scrollLock ref-counted body scroll manager", () => {
  beforeEach(() => {
    resetBodyScrollLock();
    document.body.style.overflow = "auto";
  });

  it("starts with lock count 0", () => {
    resetBodyScrollLock();
    expect(getScrollLockCount()).toBe(0);
  });

  it("locks body scroll and increments ref count", () => {
    document.body.style.overflow = "visible";
    lockBodyScroll();
    expect(getScrollLockCount()).toBe(1);
    expect(document.body.style.overflow).toBe("hidden");

    lockBodyScroll();
    expect(getScrollLockCount()).toBe(2);
    expect(document.body.style.overflow).toBe("hidden");

    // If external script cleared overflow while locked
    document.body.style.overflow = "auto";
    lockBodyScroll();
    expect(getScrollLockCount()).toBe(1);
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("unlocks body scroll and restores original overflow when count reaches 0", () => {
    document.body.style.overflow = "scroll";
    lockBodyScroll();
    lockBodyScroll();
    expect(getScrollLockCount()).toBe(2);
    expect(document.body.style.overflow).toBe("hidden");

    unlockBodyScroll();
    expect(getScrollLockCount()).toBe(1);
    expect(document.body.style.overflow).toBe("hidden");

    unlockBodyScroll();
    expect(getScrollLockCount()).toBe(0);
    expect(document.body.style.overflow).toBe("scroll");
  });

  it("does not decrement below 0 on excess unlock", () => {
    resetBodyScrollLock();
    unlockBodyScroll();
    expect(getScrollLockCount()).toBe(0);
  });

  it("resets lock count and restores overflow immediately on resetBodyScrollLock", () => {
    document.body.style.overflow = "overlay";
    lockBodyScroll();
    lockBodyScroll();
    expect(getScrollLockCount()).toBe(2);
    expect(document.body.style.overflow).toBe("hidden");

    resetBodyScrollLock();
    expect(getScrollLockCount()).toBe(0);
    expect(document.body.style.overflow).toBe("overlay");
  });

  it("handles when overflow was already hidden before lock", () => {
    document.body.style.overflow = "hidden";
    lockBodyScroll();
    expect(getScrollLockCount()).toBe(1);
    expect(document.body.style.overflow).toBe("hidden");
    unlockBodyScroll();
    expect(getScrollLockCount()).toBe(0);
  });

  it("safely no-ops in SSR environments where document is undefined", () => {
    const originalDocument = globalThis.document;
    try {
      // @ts-expect-error simulating SSR
      delete globalThis.document;
      expect(() => {
        lockBodyScroll();
        unlockBodyScroll();
        resetBodyScrollLock();
      }).not.toThrow();
    } finally {
      globalThis.document = originalDocument;
    }
  });
});

describe("focusTrap utility", () => {
  it("traps focus between first and last tabbable elements", () => {
    const container = document.createElement("div");
    container.innerHTML = `
      <button id="btn1">First</button>
      <input id="input1" type="text" />
      <button id="btn2">Last</button>
    `;
    document.body.appendChild(container);

    const btn1 = container.querySelector("#btn1") as HTMLElement;
    const btn2 = container.querySelector("#btn2") as HTMLElement;
    btn2.focus();

    // Tab on last element should cycle to first
    const tabEvent = new KeyboardEvent("keydown", { key: "Tab", cancelable: true });
    trapFocus(container, tabEvent);
    expect(tabEvent.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(btn1);

    // Shift+Tab on first element should cycle to last
    btn1.focus();
    const shiftTabEvent = new KeyboardEvent("keydown", {
      key: "Tab",
      shiftKey: true,
      cancelable: true,
    });
    trapFocus(container, shiftTabEvent);
    expect(shiftTabEvent.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(btn2);

    // Tab when activeElement is on middle element (not last) lets browser advance naturally
    const input1 = container.querySelector("#input1") as HTMLElement;
    input1.focus();
    const midTabEvent = new KeyboardEvent("keydown", { key: "Tab", cancelable: true });
    trapFocus(container, midTabEvent);
    expect(midTabEvent.defaultPrevented).toBe(false);

    // Shift+Tab when activeElement is on middle element (not first) lets browser retreat naturally
    const midShiftTabEvent = new KeyboardEvent("keydown", {
      key: "Tab",
      shiftKey: true,
      cancelable: true,
    });
    trapFocus(container, midShiftTabEvent);
    expect(midShiftTabEvent.defaultPrevented).toBe(false);

    // Non-tab key should not be handled
    const enterEvent = new KeyboardEvent("keydown", { key: "Enter", cancelable: true });
    trapFocus(container, enterEvent);
    expect(enterEvent.defaultPrevented).toBe(false);

    document.body.removeChild(container);
  });

  it("handles shift+tab when activeElement is outside or on first element", () => {
    const container = document.createElement("div");
    container.innerHTML = `<button id="first">1</button><button id="second">2</button>`;
    document.body.appendChild(container);
    const first = container.querySelector("#first") as HTMLElement;
    const second = container.querySelector("#second") as HTMLElement;

    // activeElement is outside
    document.body.focus();
    const shiftTab = new KeyboardEvent("keydown", { key: "Tab", shiftKey: true, cancelable: true });
    trapFocus(container, shiftTab);
    expect(shiftTab.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(second);

    // activeElement is first
    first.focus();
    const shiftTab2 = new KeyboardEvent("keydown", {
      key: "Tab",
      shiftKey: true,
      cancelable: true,
    });
    trapFocus(container, shiftTab2);
    expect(shiftTab2.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(second);

    // tab when activeElement is outside
    document.body.focus();
    const tab = new KeyboardEvent("keydown", { key: "Tab", cancelable: true });
    trapFocus(container, tab);
    expect(tab.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(first);

    document.body.removeChild(container);
  });

  it("initializes focus on first element or container fallback", () => {
    const containerWithBtns = document.createElement("div");
    containerWithBtns.innerHTML = `<button id="start">Start</button>`;
    document.body.appendChild(containerWithBtns);
    const startBtn = containerWithBtns.querySelector("#start") as HTMLElement;
    initFocus(containerWithBtns);
    expect(document.activeElement).toBe(startBtn);
    document.body.removeChild(containerWithBtns);

    const emptyContainer = document.createElement("div");
    emptyContainer.tabIndex = 0;
    document.body.appendChild(emptyContainer);
    initFocus(emptyContainer);
    expect(document.activeElement).toBe(emptyContainer);
    document.body.removeChild(emptyContainer);
  });

  it("restores focus to specified element if available", () => {
    const btn = document.createElement("button");
    document.body.appendChild(btn);
    btn.focus();
    expect(document.activeElement).toBe(btn);

    const otherBtn = document.createElement("button");
    document.body.appendChild(otherBtn);
    otherBtn.focus();
    expect(document.activeElement).toBe(otherBtn);

    restoreFocus(btn);
    expect(document.activeElement).toBe(btn);

    // null / non-element no-ops
    expect(() => restoreFocus(null)).not.toThrow();

    document.body.removeChild(btn);
    document.body.removeChild(otherBtn);
  });

  it("prevents default if container has no focusable elements", () => {
    const emptyContainer = document.createElement("div");
    document.body.appendChild(emptyContainer);
    const tabEvent = new KeyboardEvent("keydown", { key: "Tab", cancelable: true });
    trapFocus(emptyContainer, tabEvent);
    expect(tabEvent.defaultPrevented).toBe(true);
    document.body.removeChild(emptyContainer);
  });
});
