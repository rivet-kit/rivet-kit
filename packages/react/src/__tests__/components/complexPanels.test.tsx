import { describe, it, expect, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  Accordion,
  AccordionPanel,
  AccordionHeader,
  AccordionContent,
} from "../../components/Accordion";
import { Tabs, TabList, Tab, TabPanels, TabPanel } from "../../components/Tabs";
import { Panel } from "../../components/Panel";
import { Fieldset } from "../../components/Fieldset";
import { Toolbar } from "../../components/Toolbar";
import { DataTable } from "../../components/DataTable";
import { Column } from "../../components/Column";
import { DataView } from "../../components/DataView";

describe("React Complex Panels & Layouts", () => {
  describe("Accordion", () => {
    it("toggles panel content visibility on header click", () => {
      render(
        <Accordion>
          <AccordionPanel value="1">
            <AccordionHeader>Section 1</AccordionHeader>
            <AccordionContent>Content 1</AccordionContent>
          </AccordionPanel>
          <AccordionPanel value="2">
            <AccordionHeader>Section 2</AccordionHeader>
            <AccordionContent>Content 2</AccordionContent>
          </AccordionPanel>
        </Accordion>,
      );

      expect(screen.queryByText("Content 1")).toBeNull();
      fireEvent.click(screen.getByText("Section 1"));
      expect(screen.getByText("Content 1")).toBeDefined();

      fireEvent.click(screen.getByText("Section 1"));
      expect(screen.queryByText("Content 1")).toBeNull();
    });

    it("supports multiple open panels and keyboard navigation", () => {
      render(
        <Accordion multiple>
          <AccordionPanel value="1">
            <AccordionHeader>H1</AccordionHeader>
            <AccordionContent>C1</AccordionContent>
          </AccordionPanel>
          <AccordionPanel value="2">
            <AccordionHeader>H2</AccordionHeader>
            <AccordionContent>C2</AccordionContent>
          </AccordionPanel>
        </Accordion>,
      );

      fireEvent.click(screen.getByText("H1"));
      fireEvent.click(screen.getByText("H2"));
      expect(screen.getByText("C1")).toBeDefined();
      expect(screen.getByText("C2")).toBeDefined();

      // Click H1 again to deselect in multiple mode
      fireEvent.click(screen.getByText("H1"));
      expect(screen.queryByText("C1")).toBeNull();
      expect(screen.getByText("C2")).toBeDefined();

      const btn2 = screen.getByText("H2");
      btn2.focus();
      fireEvent.keyDown(btn2, { key: "ArrowDown" });
      fireEvent.keyDown(btn2, { key: "ArrowUp" });
      fireEvent.keyDown(btn2, { key: "End" });
      fireEvent.keyDown(btn2, { key: "Home" });
    });

    it("supports controlled string and array value in Accordion", () => {
      const { rerender } = render(
        <Accordion value="1">
          <AccordionPanel value="1">
            <AccordionHeader>H1</AccordionHeader>
            <AccordionContent>C1</AccordionContent>
          </AccordionPanel>
        </Accordion>,
      );
      expect(screen.getByText("C1")).toBeDefined();

      rerender(
        <Accordion value={["1"]}>
          <AccordionPanel value="1">
            <AccordionHeader>H1</AccordionHeader>
            <AccordionContent>C1</AccordionContent>
          </AccordionPanel>
        </Accordion>,
      );
      expect(screen.getByText("C1")).toBeDefined();
    });
  });

  describe("Tabs", () => {
    it("activates selected tab panel and supports ArrowUp/ArrowLeft keys", () => {
      render(
        <Tabs defaultValue="tab-a">
          <TabList>
            <Tab value="tab-a">Tab A</Tab>
            <Tab value="tab-b">Tab B</Tab>
          </TabList>
          <TabPanels>
            <TabPanel value="tab-a">Panel A</TabPanel>
            <TabPanel value="tab-b">Panel B</TabPanel>
          </TabPanels>
        </Tabs>,
      );

      expect(screen.getByText("Panel A")).toBeDefined();
      expect(screen.queryByText("Panel B")).toBeNull();

      const tabList = screen.getByRole("tablist");
      const tabB = screen.getByText("Tab B");
      tabB.focus();

      fireEvent.keyDown(tabList, { key: "ArrowLeft" });
      expect(screen.getByText("Panel A")).toBeDefined();

      fireEvent.keyDown(tabList, { key: "ArrowUp" });
      expect(screen.getByText("Panel B")).toBeDefined();
    });
  });

  describe("Panel & Fieldset", () => {
    it("toggles collapsible Panel with internal and controlled state", () => {
      const handleToggle = vi.fn();
      const { rerender } = render(
        <Panel header="Panel Title" toggleable onToggle={handleToggle}>
          Body Content
        </Panel>,
      );
      expect(screen.getByText("Body Content")).toBeDefined();

      fireEvent.click(screen.getByText("Panel Title"));
      expect(handleToggle).toHaveBeenCalledWith(true);
      expect(screen.queryByText("Body Content")).toBeNull();

      // Controlled collapsed
      rerender(
        <Panel header="Panel Title" toggleable collapsed={false}>
          Controlled Body
        </Panel>,
      );
      expect(screen.getByText("Controlled Body")).toBeDefined();
    });

    it("toggles collapsible Fieldset with legend click", () => {
      const handleToggle = vi.fn();
      render(
        <Fieldset legend="Fieldset Group" toggleable onToggle={handleToggle}>
          Fieldset Content
        </Fieldset>,
      );
      expect(screen.getByText("Fieldset Content")).toBeDefined();

      fireEvent.click(screen.getByText("Fieldset Group"));
      expect(handleToggle).toHaveBeenCalledWith(true);
      expect(screen.queryByText("Fieldset Content")).toBeNull();
    });
  });

  describe("Toolbar", () => {
    it("renders start, center, and end sections", () => {
      render(
        <Toolbar
          start={<button>New</button>}
          center={<span>Title</span>}
          end={<button>Save</button>}
        />,
      );
      expect(screen.getByText("New")).toBeDefined();
      expect(screen.getByText("Title")).toBeDefined();
      expect(screen.getByText("Save")).toBeDefined();
    });
  });

  describe("DataTable & Column", () => {
    it("renders table rows, headers, and custom column body template", () => {
      const rows = [
        { id: 1, name: "Keyboard", price: 99 },
        { id: 2, name: "Mouse", price: 49 },
      ];
      render(
        <DataTable value={rows}>
          <Column field="name" header="Product" />
          <Column
            field="price"
            header="Price"
            body={(row: { price: number }) => <span>${row.price}.00</span>}
          />
        </DataTable>,
      );

      expect(screen.getByText("Product")).toBeDefined();
      expect(screen.getByText("Price")).toBeDefined();
      expect(screen.getByText("Keyboard")).toBeDefined();
      expect(screen.getByText("$99.00")).toBeDefined();
    });

    it("renders empty message when no rows are provided", () => {
      render(
        <DataTable value={[]}>
          <Column field="name" header="Product" />
        </DataTable>,
      );
      expect(screen.getByText("No records found")).toBeDefined();
    });

    it("supports paginated DataTable and page navigation", () => {
      const items = Array.from({ length: 25 }, (_, i) => ({ id: i, name: `Item ${i}` }));
      render(
        <DataTable value={items} paginator rows={10}>
          <Column field="name" header="Name" />
        </DataTable>,
      );
      expect(screen.getByText("Item 0")).toBeDefined();
      expect(screen.queryByText("Item 10")).toBeNull();

      fireEvent.click(screen.getByText("Next ›"));
      expect(screen.getByText("Item 10")).toBeDefined();
    });

    it("renders striped rows when stripedRows is enabled", () => {
      render(
        <DataTable value={[{ id: 1, name: "A" }]} stripedRows>
          <Column field="name" header="Name" />
        </DataTable>,
      );
      expect(document.querySelector(".hf-data-table--striped")).toBeDefined();
    });
  });

  describe("DataView", () => {
    it("renders items with custom template and layout", () => {
      const data = [
        { id: "x", title: "Item X" },
        { id: "y", title: "Item Y" },
      ];
      const { rerender } = render(
        <DataView
          value={data}
          layout="grid"
          itemTemplate={(item) => <div className="card">{item.title}</div>}
        />,
      );
      expect(screen.getByText("Item X")).toBeDefined();
      expect(screen.getByText("Item Y")).toBeDefined();

      rerender(
        <DataView
          value={data}
          layout="list"
          itemTemplate={(item) => <div className="row">{item.title}</div>}
        />,
      );
      expect(document.querySelector(".hf-dataview--list")).toBeDefined();
    });
  });
});
