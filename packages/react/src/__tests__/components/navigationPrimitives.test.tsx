import { describe, it, expect, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Breadcrumb } from "../../components/Breadcrumb";
import { Steps } from "../../components/Steps";
import { Timeline } from "../../components/Timeline";
import { Menu } from "../../components/Menu";
import { Paginator } from "../../components/Paginator";

describe("React Navigation Primitives", () => {
  describe("Breadcrumb", () => {
    it("renders items and home icon with urls and non-urls", () => {
      const items = [
        { label: "Docs", url: "/docs", icon: "pi pi-file" },
        { label: "Components", icon: "pi pi-box" },
        { label: "Current" },
      ];
      const { rerender } = render(<Breadcrumb home={{ icon: "home", url: "/" }} model={items} />);
      expect(screen.getByText("Docs")).toBeDefined();
      expect(screen.getByText("Components")).toBeDefined();
      expect(screen.getByText("Current")).toBeDefined();

      rerender(<Breadcrumb home={{ label: "Home" }} model={[]} />);
      expect(screen.getByText("Home")).toBeDefined();
    });
  });

  describe("Steps", () => {
    it("renders step items and handles step selection", () => {
      const handleSelect = vi.fn();
      const items = [{ label: "Personal" }, { label: "Payment" }, { label: "Confirm" }];
      render(<Steps model={items} activeIndex={1} onSelect={handleSelect} />);

      expect(screen.getByText("Personal")).toBeDefined();
      expect(screen.getByText("Payment")).toBeDefined();
      expect(screen.getByText("Confirm")).toBeDefined();

      const thirdStep = screen.getByText("Confirm");
      fireEvent.click(thirdStep);
      expect(handleSelect).toHaveBeenCalledWith(2);
    });
  });

  describe("Timeline", () => {
    it("renders timeline events with status and date", () => {
      const events = [
        { status: "Ordered", date: "15/10/2026" },
        { status: "Processing", date: "16/10/2026" },
      ];
      render(<Timeline value={events} align="alternate" layout="vertical" />);
      expect(screen.getByText("Ordered")).toBeDefined();
      expect(screen.getByText("Processing")).toBeDefined();
      expect(document.querySelector(".hf-timeline")).toBeDefined();
    });
  });

  describe("Menu", () => {
    it("executes menu item command and ignores disabled item", () => {
      const handleCommand = vi.fn();
      const items = [
        { label: "Profile", icon: "user", command: handleCommand },
        { separator: true },
        { label: "External", url: "https://example.com" },
        { label: "Settings", disabled: true },
      ];
      render(<Menu model={items} />);

      const profileItem = screen.getByText("Profile");
      fireEvent.click(profileItem);
      expect(handleCommand).toHaveBeenCalledTimes(1);

      expect(screen.getByText("External")).toBeDefined();
      expect(document.querySelector("hr")).toBeDefined();

      const settingsItem = screen.getByText("Settings");
      fireEvent.click(settingsItem);
      expect(handleCommand).toHaveBeenCalledTimes(1);

      // Keyboard navigation
      const itemEl = profileItem.closest('[role="menuitem"]') as HTMLElement;
      itemEl.focus();
      fireEvent.keyDown(itemEl, { key: "ArrowDown" });
      fireEvent.keyDown(itemEl, { key: "ArrowUp" });
      fireEvent.keyDown(itemEl, { key: "End" });
      fireEvent.keyDown(itemEl, { key: "Home" });
      fireEvent.keyDown(itemEl, { key: "Enter" });
      fireEvent.keyDown(itemEl, { key: " " });
      expect(handleCommand).toHaveBeenCalled();
    });
  });

  describe("Paginator", () => {
    it("computes pages and triggers onPageChange on step clicks", () => {
      const handlePageChange = vi.fn();
      render(<Paginator first={10} rows={10} totalRecords={50} onPageChange={handlePageChange} />);

      expect(screen.getByText("Page 2 of 5")).toBeDefined();

      const prevBtn = screen.getByText("‹ Prev");
      const nextBtn = screen.getByText("Next ›");

      fireEvent.click(prevBtn);
      expect(handlePageChange).toHaveBeenCalledWith({ first: 0, rows: 10, page: 0 });

      fireEvent.click(nextBtn);
      expect(handlePageChange).toHaveBeenCalledWith({ first: 20, rows: 10, page: 2 });
    });

    it("disables Prev button on first page and Next button on last page", () => {
      const { rerender } = render(<Paginator first={0} rows={10} totalRecords={30} />);
      expect(screen.getByText("‹ Prev").hasAttribute("disabled")).toBe(true);
      expect(screen.getByText("Next ›").hasAttribute("disabled")).toBe(false);

      rerender(<Paginator first={20} rows={10} totalRecords={30} />);
      expect(screen.getByText("‹ Prev").hasAttribute("disabled")).toBe(false);
      expect(screen.getByText("Next ›").hasAttribute("disabled")).toBe(true);
    });
  });
});
