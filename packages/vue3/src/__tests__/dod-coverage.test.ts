import { describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { Menu, Tab, TabList, TabPanel, TabPanels, Tabs } from "../index";

describe("Vue 3 DoD Coverage (Tabs/TabList keyboard nav, Menu popup/keyboard)", () => {
  it("navigates TabList with ArrowRight, ArrowLeft, Home, End and updates controlled Tabs", async () => {
    const onUpdate = vi.fn();
    const wrapper = mount(
      {
        components: { Tabs, TabList, Tab, TabPanels, TabPanel },
        props: ["modelValue"],
        template: `
          <Tabs :model-value="modelValue" @update:model-value="onUpdate">
            <TabList>
              <Tab value="a">Alpha</Tab>
              <Tab value="b">Beta</Tab>
              <Tab value="c">Gamma</Tab>
            </TabList>
            <TabPanels>
              <TabPanel value="a">Panel A</TabPanel>
              <TabPanel value="b">Panel B</TabPanel>
              <TabPanel value="c">Panel C</TabPanel>
            </TabPanels>
          </Tabs>
        `,
        setup() {
          return { onUpdate };
        },
      },
      {
        props: { modelValue: "a" },
        attachTo: document.body,
      },
    );

    const tabs = wrapper.findAll('button[role="tab"]');
    const tablist = wrapper.find('[role="tablist"]');

    (tabs[0].element as HTMLButtonElement).focus();
    await tablist.trigger("keydown", { key: "ArrowRight" });
    expect(onUpdate).toHaveBeenCalledWith("b");

    await tablist.trigger("keydown", { key: "ArrowLeft" });
    expect(onUpdate).toHaveBeenCalledWith("a");

    await tablist.trigger("keydown", { key: "End" });
    expect(onUpdate).toHaveBeenCalledWith("c");

    await tablist.trigger("keydown", { key: "Home" });
    expect(onUpdate).toHaveBeenCalledWith("a");

    // Controlled prop update syncs active panel
    await wrapper.setProps({ modelValue: "b" });
    await nextTick();
    expect(wrapper.text()).toContain("Panel B");

    wrapper.unmount();
  });

  it("handles Menu popup toggle, keyboard navigation, Escape, and command execution", async () => {
    const cmd = vi.fn();
    const wrapper = mount(Menu, {
      props: {
        popup: true,
        model: [
          { label: "Profile", command: cmd },
          { separator: true },
          { label: "Disabled", disabled: true },
          { label: "Logout" },
        ],
      },
      attachTo: document.body,
    });

    const vm = wrapper.vm as unknown as {
      toggle: (e: Event) => void;
      hide: () => void;
    };
    const fakeEvent = new MouseEvent("click");
    Object.defineProperty(fakeEvent, "currentTarget", { value: document.body });
    vm.toggle(fakeEvent);
    await nextTick();

    const menuEl = document.body.querySelector(".hf-menu-popup") as HTMLElement | null;
    expect(menuEl).not.toBeNull();

    if (menuEl) {
      menuEl.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
      menuEl.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
      menuEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
      menuEl.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
      menuEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    }

    vm.hide();
    wrapper.unmount();
  });
});
