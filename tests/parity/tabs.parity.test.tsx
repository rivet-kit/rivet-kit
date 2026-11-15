// @ts-nocheck
import { h } from "vue";
import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import {
  Tabs as ReactTabs,
  TabList as ReactTabList,
  Tab as ReactTab,
  TabPanels as ReactTabPanels,
  TabPanel as ReactTabPanel,
} from "../../packages/react/src/components/Tabs";
import VueTabs from "../../packages/vue3/src/components/Tabs.vue";
import VueTabList from "../../packages/vue3/src/components/TabList.vue";
import VueTab from "../../packages/vue3/src/components/Tab.vue";
import VueTabPanels from "../../packages/vue3/src/components/TabPanels.vue";
import VueTabPanel from "../../packages/vue3/src/components/TabPanel.vue";

describe("Tabs Cross-Framework DOM Parity", () => {
  it("renders identical tablist, tab buttons with ARIA states, and active tabpanel", () => {
    const { container: rContainer } = render(
      <ReactTabs defaultValue="0">
        <ReactTabList>
          <ReactTab value="0">Tab 1</ReactTab>
          <ReactTab value="1">Tab 2</ReactTab>
        </ReactTabList>
        <ReactTabPanels>
          <ReactTabPanel value="0">Panel 1 Content</ReactTabPanel>
          <ReactTabPanel value="1">Panel 2 Content</ReactTabPanel>
        </ReactTabPanels>
      </ReactTabs>,
    );

    const vWrapper = mount(VueTabs, {
      props: { defaultValue: "0" },
      slots: {
        default: () => [
          h(VueTabList, () => [
            h(VueTab, { value: "0" }, () => "Tab 1"),
            h(VueTab, { value: "1" }, () => "Tab 2"),
          ]),
          h(VueTabPanels, () => [
            h(VueTabPanel, { value: "0" }, () => "Panel 1 Content"),
            h(VueTabPanel, { value: "1" }, () => "Panel 2 Content"),
          ]),
        ],
      },
    });

    const rList = rContainer.querySelector('[role="tablist"]') as HTMLElement;
    const vList = vWrapper.find('[role="tablist"]').element as HTMLElement;

    expect(rList).not.toBeNull();
    expect(vList).not.toBeNull();

    const rTabs = rContainer.querySelectorAll('[role="tab"]');
    const vTabs = vWrapper.findAll('[role="tab"]');

    expect(rTabs.length).toBe(2);
    expect(vTabs.length).toBe(2);

    expect(rTabs[0].getAttribute("aria-selected")).toBe("true");
    expect(vTabs[0].attributes("aria-selected")).toBe("true");

    expect(rTabs[1].getAttribute("aria-selected")).toBe("false");
    expect(vTabs[1].attributes("aria-selected")).toBe("false");

    const rPanel = rContainer.querySelector('[role="tabpanel"]') as HTMLElement;
    const vPanel = vWrapper.find('[role="tabpanel"]').element as HTMLElement;

    expect(rPanel).not.toBeNull();
    expect(vPanel).not.toBeNull();
    expect(rPanel.textContent).toContain("Panel 1 Content");
    expect(vPanel.textContent).toContain("Panel 1 Content");
  });
});
