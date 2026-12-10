import { describe, it, expect, vi } from "vitest";
import { nextTick } from "vue";
import { mount } from "@vue/test-utils";
import Tabs from "../../components/Tabs.vue";
import TabList from "../../components/TabList.vue";
import Tab from "../../components/Tab.vue";
import TabPanels from "../../components/TabPanels.vue";
import TabPanel from "../../components/TabPanel.vue";
import Accordion from "../../components/Accordion.vue";
import AccordionPanel from "../../components/AccordionPanel.vue";
import AccordionHeader from "../../components/AccordionHeader.vue";
import AccordionContent from "../../components/AccordionContent.vue";
import Menu from "../../components/Menu.vue";
import Rating from "../../components/Rating.vue";
import Slider from "../../components/Slider.vue";
import MultiSelect from "../../components/MultiSelect.vue";

describe("WAI-ARIA APG Keyboard Navigation (Vue 3)", () => {
  describe("Tabs", () => {
    it("navigates tabs using ArrowRight, ArrowLeft, Home, End", async () => {
      const w = mount(
        {
          components: { Tabs, TabList, Tab, TabPanels, TabPanel },
          template: `
            <Tabs default-value="1">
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
          `,
        },
        { attachTo: document.body },
      );

      const tab1 = w.element.querySelector("#tab-1") as HTMLElement;
      const tab2 = w.element.querySelector("#tab-2") as HTMLElement;
      const tab3 = w.element.querySelector("#tab-3") as HTMLElement;

      tab1.focus();
      expect(document.activeElement).toBe(tab1);

      tab1.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
      await nextTick();
      expect(document.activeElement).toBe(tab2);

      tab2.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
      await nextTick();
      expect(document.activeElement).toBe(tab3);

      tab3.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
      await nextTick();
      expect(document.activeElement).toBe(tab1);

      w.unmount();
    });
  });

  describe("Accordion", () => {
    it("traverses headers via ArrowDown, ArrowUp, Home, End", async () => {
      const w = mount(
        {
          components: { Accordion, AccordionPanel, AccordionHeader, AccordionContent },
          template: `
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
            </Accordion>
          `,
        },
        { attachTo: document.body },
      );

      const headers = Array.from(
        w.element.querySelectorAll<HTMLButtonElement>(".hf-accordion-header"),
      );
      headers[0].focus();
      expect(document.activeElement).toBe(headers[0]);

      headers[0].dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
      expect(document.activeElement).toBe(headers[1]);

      headers[1].dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
      expect(document.activeElement).toBe(headers[2]);

      headers[2].dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
      expect(document.activeElement).toBe(headers[0]);

      w.unmount();
    });
  });

  describe("Menu", () => {
    it("has role=menu, role=menuitem, and keyboard navigation", async () => {
      const cmd1 = vi.fn();
      const cmd2 = vi.fn();
      const items = [
        { label: "Item 1", command: cmd1 },
        { label: "Item 2", command: cmd2 },
      ];

      const w = mount(Menu, { props: { model: items }, attachTo: document.body });
      expect(w.attributes("role")).toBe("menu");

      const menuItems = Array.from(w.element.querySelectorAll<HTMLElement>('[role="menuitem"]'));
      expect(menuItems).toHaveLength(2);

      menuItems[0].focus();
      expect(document.activeElement).toBe(menuItems[0]);

      menuItems[0].dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
      expect(document.activeElement).toBe(menuItems[1]);

      menuItems[1].dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
      expect(cmd2).toHaveBeenCalledTimes(1);

      w.unmount();
    });
  });

  describe("Rating", () => {
    it("has role=slider and responds to arrow keys, Home, End", async () => {
      const w = mount(Rating, { props: { modelValue: 2, stars: 5 } });
      const slider = w.find('[role="slider"]');
      expect(slider.attributes("aria-valuenow")).toBe("2");
      expect(slider.attributes("aria-valuemin")).toBe("0");
      expect(slider.attributes("aria-valuemax")).toBe("5");

      await slider.trigger("keydown", { key: "ArrowRight" });
      const emittedRating = w.emitted("update:modelValue") ?? [];
      expect(emittedRating[0]).toEqual([3]);

      await slider.trigger("keydown", { key: "ArrowDown" });
      expect(w.emitted("update:modelValue")?.[1]).toEqual([1]);

      await slider.trigger("keydown", { key: "Home" });
      expect(w.emitted("update:modelValue")?.[2]).toEqual([0]);

      await slider.trigger("keydown", { key: "End" });
      expect(w.emitted("update:modelValue")?.[3]).toEqual([5]);
    });
  });

  describe("Slider", () => {
    it("has role=slider and responds to Home/End", async () => {
      const w = mount(Slider, { props: { modelValue: 50, min: 0, max: 100 } });
      const slider = w.find('[role="slider"]');
      expect(slider.attributes("aria-valuenow")).toBe("50");

      await slider.trigger("keydown", { key: "Home" });
      expect(w.emitted("update:modelValue")?.[0]).toEqual([0]);

      await slider.trigger("keydown", { key: "End" });
      expect(w.emitted("update:modelValue")?.[1]).toEqual([100]);
    });
  });

  describe("MultiSelect", () => {
    it("has role=combobox, opens with Enter/Down, lists options with role=option", async () => {
      const options = [
        { label: "Option A", value: "a" },
        { label: "Option B", value: "b" },
      ];

      const w = mount(MultiSelect, {
        props: { options, modelValue: ["a"], teleport: false },
      });

      const combobox = w.find('[role="combobox"]');
      expect(combobox.exists()).toBe(true);
      expect(combobox.attributes("aria-expanded")).toBe("false");

      await combobox.trigger("keydown", { key: "Enter" });
      expect(combobox.attributes("aria-expanded")).toBe("true");

      const listbox = w.find('[role="listbox"]');
      expect(listbox.exists()).toBe(true);

      const opts = w.findAll('[role="option"]');
      expect(opts).toHaveLength(2);
      expect(opts[0].attributes("aria-selected")).toBe("true");
      expect(opts[1].attributes("aria-selected")).toBe("false");

      await opts[1].trigger("keydown", { key: "Enter" });
      expect(w.emitted("update:modelValue")).toEqual([[["a", "b"]]]);
    });
  });
});
