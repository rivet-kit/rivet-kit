import React, { useState } from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { Dialog } from "../components/Dialog";
import { Drawer } from "../components/Drawer";
import { Toast, toastStore, useToast } from "../components/Toast";

describe("Overlay Hardening: Dialog & Drawer (React)", () => {
  let originalOverflow: string;

  beforeEach(() => {
    originalOverflow = document.body.style.overflow;
  });

  afterEach(() => {
    document.body.style.overflow = originalOverflow;
  });

  describe("Dialog", () => {
    it("renders into document.body via portal and locks body scroll", () => {
      const { unmount } = render(
        <Dialog visible={true} header="Test Modal">
          <p>Modal Body</p>
        </Dialog>,
      );

      const dialog = document.body.querySelector(".hf-dialog");
      expect(dialog).not.toBeNull();
      expect(document.body.style.overflow).toBe("hidden");

      unmount();
      expect(document.body.style.overflow).toBe(originalOverflow);
    });

    it("respects blockScroll=false", () => {
      render(
        <Dialog visible={true} blockScroll={false} header="Test Modal">
          <p>Modal Body</p>
        </Dialog>,
      );
      expect(document.body.style.overflow).toBe(originalOverflow);
    });

    it("closes on Escape key press by default", () => {
      const handleHide = vi.fn();
      render(
        <Dialog visible={true} onHide={handleHide}>
          <p>Content</p>
        </Dialog>,
      );

      fireEvent.keyDown(document, { key: "Escape" });
      expect(handleHide).toHaveBeenCalledTimes(1);
    });

    it("does not close on Escape key if closeOnEscape is false", () => {
      const handleHide = vi.fn();
      render(
        <Dialog visible={true} closeOnEscape={false} onHide={handleHide}>
          <p>Content</p>
        </Dialog>,
      );

      fireEvent.keyDown(document, { key: "Escape" });
      expect(handleHide).not.toHaveBeenCalled();
    });

    it("dismisses on backdrop click when dismissableMask is true", () => {
      const handleHide = vi.fn();
      render(
        <Dialog visible={true} dismissableMask={true} onHide={handleHide}>
          <p>Content</p>
        </Dialog>,
      );

      const backdrop = document.body.querySelector(".hf-dialog__backdrop")!;
      fireEvent.click(backdrop);
      expect(handleHide).toHaveBeenCalledTimes(1);
    });

    it("does not dismiss on backdrop click when dismissableMask is false", () => {
      const handleHide = vi.fn();
      render(
        <Dialog visible={true} dismissableMask={false} onHide={handleHide}>
          <p>Content</p>
        </Dialog>,
      );

      const backdrop = document.body.querySelector(".hf-dialog__backdrop")!;
      fireEvent.click(backdrop);
      expect(handleHide).not.toHaveBeenCalled();
    });

    it("traps focus inside the dialog panel on Tab and Shift+Tab", async () => {
      vi.useFakeTimers();
      render(
        <Dialog visible={true}>
          <button id="btn1">Button 1</button>
          <button id="btn2">Button 2</button>
        </Dialog>,
      );

      act(() => {
        vi.runAllTimers();
      });

      const btn1 = screen.getByText("Button 1");
      const btn2 = screen.getByText("Button 2");

      expect(document.activeElement).toBe(btn1);

      // Focus last button and press Tab -> wraps to first
      btn2.focus();
      expect(document.activeElement).toBe(btn2);
      fireEvent.keyDown(document, { key: "Tab" });
      expect(document.activeElement).toBe(btn1);

      // Shift+Tab on first -> wraps to last
      fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
      expect(document.activeElement).toBe(btn2);

      vi.useRealTimers();
    });

    it("restores focus to previous active element on hide", () => {
      const TestWrapper = () => {
        const [open, setOpen] = useState(false);
        return (
          <div>
            <button id="trigger" onClick={() => setOpen(true)}>
              Open
            </button>
            <Dialog visible={open} onHide={() => setOpen(false)}>
              <button id="inside">Inside</button>
            </Dialog>
          </div>
        );
      };

      render(<TestWrapper />);
      const trigger = screen.getByText("Open");
      trigger.focus();
      expect(document.activeElement).toBe(trigger);

      fireEvent.click(trigger);
      expect(screen.getByText("Inside")).toBeDefined();

      // Close via escape
      fireEvent.keyDown(document, { key: "Escape" });
      expect(document.activeElement).toBe(trigger);
    });
  });

  describe("Drawer", () => {
    it("renders into document.body, locks scroll, and supports Escape to close", () => {
      const handleHide = vi.fn();
      const { unmount } = render(
        <Drawer visible={true} onHide={handleHide} position="left" header="Drawer Title">
          <p>Drawer Content</p>
        </Drawer>,
      );

      expect(document.body.querySelector(".hf-drawer--left")).not.toBeNull();
      expect(document.body.style.overflow).toBe("hidden");

      fireEvent.keyDown(document, { key: "Escape" });
      expect(handleHide).toHaveBeenCalledTimes(1);

      unmount();
      expect(document.body.style.overflow).toBe(originalOverflow);
    });

    it("respects dismissableMask on backdrop click", () => {
      const handleHide = vi.fn();
      const { rerender } = render(
        <Drawer visible={true} dismissableMask={false} onHide={handleHide}>
          <p>Drawer Content</p>
        </Drawer>,
      );

      const backdrop = document.body.querySelector(".hf-drawer__backdrop")!;
      fireEvent.click(backdrop);
      expect(handleHide).not.toHaveBeenCalled();

      rerender(
        <Drawer visible={true} dismissableMask={true} onHide={handleHide}>
          <p>Drawer Content</p>
        </Drawer>,
      );
      fireEvent.click(document.body.querySelector(".hf-drawer__backdrop")!);
      expect(handleHide).toHaveBeenCalledTimes(1);
    });

    it("supports various positions and portal=false", () => {
      const { container } = render(
        <Drawer visible={true} position="right" portal={false}>
          Inline Drawer
        </Drawer>,
      );
      expect(container.querySelector(".hf-drawer--right")).not.toBeNull();
    });

    it("traps focus and restores previous active element", async () => {
      vi.useFakeTimers();
      const TestDrawerWrapper = () => {
        const [open, setOpen] = useState(false);
        return (
          <div>
            <button id="drawer-btn" onClick={() => setOpen(true)}>
              Open Drawer
            </button>
            <Drawer visible={open} onHide={() => setOpen(false)}>
              <button id="in-btn-1">Inside 1</button>
              <button id="in-btn-2">Inside 2</button>
            </Drawer>
          </div>
        );
      };

      render(<TestDrawerWrapper />);
      const openBtn = screen.getByText("Open Drawer");
      openBtn.focus();
      expect(document.activeElement).toBe(openBtn);

      fireEvent.click(openBtn);

      act(() => {
        vi.runAllTimers();
      });

      const inBtn1 = screen.getByText("Inside 1");
      const inBtn2 = screen.getByText("Inside 2");
      expect(document.activeElement).toBe(inBtn1);

      inBtn2.focus();
      fireEvent.keyDown(document, { key: "Tab" });
      expect(document.activeElement).toBe(inBtn1);

      fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
      expect(document.activeElement).toBe(inBtn2);

      // Close via Escape and verify restored focus
      fireEvent.keyDown(document, { key: "Escape" });
      expect(document.activeElement).toBe(openBtn);

      vi.useRealTimers();
    });
  });

  describe("Toast", () => {
    it("renders with position class and dismisses via close button", () => {
      toastStore.clear();

      render(<Toast position="bottom-left" />);
      act(() => {
        toastStore.add({ summary: "Hello", detail: "World", severity: "success", life: 0 });
      });

      expect(document.body.querySelector(".hf-toast-container--bottom-left")).not.toBeNull();
      expect(screen.getByText("Hello")).toBeDefined();
      expect(screen.getByText("World")).toBeDefined();

      const closeBtn = screen.getByRole("button", { name: "Close" });
      fireEvent.click(closeBtn);
      expect(screen.queryByText("Hello")).toBeNull();
    });

    it("pauses timer on mouse enter and resumes on mouse leave", () => {
      vi.useFakeTimers();
      toastStore.clear();

      render(<Toast />);
      act(() => {
        toastStore.add({ summary: "Hoverable", life: 1000 });
      });

      const item = screen.getByRole("alert");
      expect(item).toBeDefined();

      // Advance 500ms
      act(() => {
        vi.advanceTimersByTime(500);
      });
      expect(screen.getByText("Hoverable")).toBeDefined();

      // Hover -> pauses
      fireEvent.mouseEnter(item);

      // Advance another 2000ms while hovered -> still present!
      act(() => {
        vi.advanceTimersByTime(2000);
      });
      expect(screen.getByText("Hoverable")).toBeDefined();

      // Mouse leave -> resumes with remaining ~500ms
      fireEvent.mouseLeave(item);

      act(() => {
        vi.advanceTimersByTime(600);
      });
      expect(screen.queryByText("Hoverable")).toBeNull();

      vi.useRealTimers();
    });

    it("supports pause, resume, and remove via useToast hook", () => {
      const { add, pause, resume, remove, clear } = useToast();
      clear();
      add({ summary: "Manual Control", life: 5000 });
      const msgs = toastStore.getMessages();
      expect(msgs).toHaveLength(1);
      const id = msgs[0].id;

      pause(id);
      resume(id);
      remove(id);
      expect(toastStore.getMessages()).toHaveLength(0);
    });
  });
});
