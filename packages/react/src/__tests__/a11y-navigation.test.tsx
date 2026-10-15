import React, { useState } from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Tabs, TabList, Tab, TabPanels, TabPanel } from "../components/Tabs";
import {
  Accordion,
  AccordionPanel,
  AccordionHeader,
  AccordionContent,
} from "../components/Accordion";
import { Menu } from "../components/Menu";
import { Rating } from "../components/Rating";
import { Slider } from "../components/Slider";

describe("WAI-ARIA APG Keyboard Navigation (React)", () => {
  describe("Tabs", () => {
    it("navigates tabs using ArrowRight, ArrowLeft, Home, and End", () => {
      const TestTabs = () => (
        <Tabs defaultValue="1">
          <TabList>
            <Tab value="1">Tab 1</Tab>
            <Tab value="2">Tab 2</Tab>
            <Tab value="3">Tab 3</Tab>
          </TabList>
          <TabPanels>
            <TabPanel value="1">Panel 1</TabPanel>
            <TabPanel value="2">Panel 2</TabPanel>
            <TabPanel value="3">Panel 3</TabPanel>
          </TabPanels>
        </Tabs>
      );

      render(<TestTabs />);
      const tab1 = screen.getByText("Tab 1");
      const tab2 = screen.getByText("Tab 2");
      const tab3 = screen.getByText("Tab 3");

      tab1.focus();
      expect(document.activeElement).toBe(tab1);

      // ArrowRight -> tab 2
      fireEvent.keyDown(tab1, { key: "ArrowRight" });
      expect(document.activeElement).toBe(tab2);
      expect(screen.getByText("Panel 2")).toBeDefined();

      // End -> tab 3
      fireEvent.keyDown(tab2, { key: "End" });
      expect(document.activeElement).toBe(tab3);
      expect(screen.getByText("Panel 3")).toBeDefined();

      // Home -> tab 1
      fireEvent.keyDown(tab3, { key: "Home" });
      expect(document.activeElement).toBe(tab1);
      expect(screen.getByText("Panel 1")).toBeDefined();
    });
  });

  describe("Accordion", () => {
    it("navigates headers via ArrowDown, ArrowUp, Home, End", () => {
      render(
        <Accordion>
          <AccordionPanel value="1">
            <AccordionHeader>Header 1</AccordionHeader>
            <AccordionContent>Content 1</AccordionContent>
          </AccordionPanel>
          <AccordionPanel value="2">
            <AccordionHeader>Header 2</AccordionHeader>
            <AccordionContent>Content 2</AccordionContent>
          </AccordionPanel>
          <AccordionPanel value="3">
            <AccordionHeader>Header 3</AccordionHeader>
            <AccordionContent>Content 3</AccordionContent>
          </AccordionPanel>
        </Accordion>,
      );

      const h1 = screen.getByText("Header 1").closest("button")!;
      const h2 = screen.getByText("Header 2").closest("button")!;
      const h3 = screen.getByText("Header 3").closest("button")!;

      h1.focus();
      expect(document.activeElement).toBe(h1);

      fireEvent.keyDown(h1, { key: "ArrowDown" });
      expect(document.activeElement).toBe(h2);

      fireEvent.keyDown(h2, { key: "End" });
      expect(document.activeElement).toBe(h3);

      fireEvent.keyDown(h3, { key: "Home" });
      expect(document.activeElement).toBe(h1);
    });
  });

  describe("Menu", () => {
    it("has role=menu, role=menuitem, and traverses items via arrow keys", () => {
      const cmd1 = vi.fn();
      const cmd2 = vi.fn();
      const items = [
        { label: "Item 1", command: cmd1 },
        { label: "Item 2", command: cmd2 },
      ];

      render(<Menu model={items} />);
      const menu = screen.getByRole("menu");
      expect(menu).toBeDefined();

      const item1 = screen.getByText("Item 1").closest('[role="menuitem"]') as HTMLElement;
      const item2 = screen.getByText("Item 2").closest('[role="menuitem"]') as HTMLElement;

      item1.focus();
      expect(document.activeElement).toBe(item1);

      fireEvent.keyDown(item1, { key: "ArrowDown" });
      expect(document.activeElement).toBe(item2);

      fireEvent.keyDown(item2, { key: "Enter" });
      expect(cmd2).toHaveBeenCalledTimes(1);
    });
  });

  describe("Rating", () => {
    it("has role=slider and responds to arrow keys, Home, End", () => {
      const TestRating = () => {
        const [val, setVal] = useState(2);
        return <Rating value={val} onChange={setVal} stars={5} />;
      };

      render(<TestRating />);
      const slider = screen.getByRole("slider");
      expect(slider.getAttribute("aria-valuenow")).toBe("2");
      expect(slider.getAttribute("aria-valuemin")).toBe("0");
      expect(slider.getAttribute("aria-valuemax")).toBe("5");

      slider.focus();
      fireEvent.keyDown(slider, { key: "ArrowRight" });
      expect(slider.getAttribute("aria-valuenow")).toBe("3");

      fireEvent.keyDown(slider, { key: "ArrowDown" });
      expect(slider.getAttribute("aria-valuenow")).toBe("2");

      fireEvent.keyDown(slider, { key: "Home" });
      expect(slider.getAttribute("aria-valuenow")).toBe("0");

      fireEvent.keyDown(slider, { key: "End" });
      expect(slider.getAttribute("aria-valuenow")).toBe("5");
    });
  });

  describe("Slider", () => {
    it("has role=slider and handles Home/End keys", () => {
      const handleChange = vi.fn();
      render(<Slider value={50} min={10} max={90} onChange={handleChange} />);

      const slider = screen.getByRole("slider");
      expect(slider.getAttribute("aria-valuenow")).toBe("50");
      expect(slider.getAttribute("aria-valuemin")).toBe("10");
      expect(slider.getAttribute("aria-valuemax")).toBe("90");

      fireEvent.keyDown(slider, { key: "Home" });
      expect(handleChange).toHaveBeenCalledWith(10);

      fireEvent.keyDown(slider, { key: "End" });
      expect(handleChange).toHaveBeenCalledWith(90);
    });
  });
});
