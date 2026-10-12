import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { h } from "vue";
import {
  Badge,
  Chip,
  Divider,
  Fieldset,
  FloatLabel,
  ProgressBar,
  ProgressSpinner,
  Skeleton,
  Panel,
  Timeline,
  Breadcrumb,
  Steps,
  Toolbar,
  DataView,
  Image,
  InlineMessage,
  Password,
  MultiSelect,
  Rating,
  Carousel,
  Knob,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
} from "../../compat";

describe("extendedPrimitives", () => {
  it("renders Badge with severity and value", () => {
    const wrapper = mount(Badge, { props: { value: "42", severity: "success" } });
    expect(wrapper.text()).toContain("42");
    expect(wrapper.classes()).toContain("rk-badge");
    expect(wrapper.classes()).toContain("bg-emerald-600");
  });

  it("renders Chip with label and removable click", async () => {
    const wrapper = mount(Chip, { props: { label: "Tag 1", removable: true } });
    expect(wrapper.text()).toContain("Tag 1");
    expect(wrapper.classes()).toContain("rk-chip");
    const btn = wrapper.find("button");
    expect(btn.exists()).toBe(true);
    await btn.trigger("click");
    expect(wrapper.emitted("remove")).toHaveLength(1);
  });

  it("renders Divider with layout and type", () => {
    const wrapper = mount(Divider, {
      props: { layout: "horizontal", type: "dashed" },
      slots: { default: "OR" },
    });
    expect(wrapper.classes()).toContain("rk-divider");
    expect(wrapper.classes()).toContain("border-dashed");
    expect(wrapper.text()).toContain("OR");
  });

  it("renders Fieldset with legend and toggles collapsed state", async () => {
    const wrapper = mount(Fieldset, {
      props: { legend: "Details", toggleable: true },
      slots: { default: "Content" },
    });
    expect(wrapper.find("legend").text()).toBe("Details");
    expect(wrapper.find(".rk-fieldset__content").exists()).toBe(true);
    await wrapper.find("legend").trigger("click");
    expect(wrapper.find(".rk-fieldset__content").exists()).toBe(false);
  });

  it("renders FloatLabel wrapping input", () => {
    const wrapper = mount(FloatLabel, {
      slots: { default: '<input id="t" /><label for="t">Label</label>' },
    });
    expect(wrapper.classes()).toContain("rk-floatlabel");
    expect(wrapper.find("input").exists()).toBe(true);
  });

  it("renders ProgressBar in determinate mode", () => {
    const wrapper = mount(ProgressBar, { props: { value: 75, mode: "determinate" } });
    expect(wrapper.classes()).toContain("rk-progressbar");
    expect(wrapper.text()).toContain("75%");
  });

  it("renders ProgressSpinner with svg animation", () => {
    const wrapper = mount(ProgressSpinner);
    expect(wrapper.classes()).toContain("rk-progressspinner");
    expect(wrapper.find("svg").exists()).toBe(true);
  });

  it("renders Skeleton with dimensions", () => {
    const wrapper = mount(Skeleton, { props: { width: "100px", height: "20px" } });
    expect(wrapper.classes()).toContain("rk-skeleton");
    expect(wrapper.attributes("style")).toContain("width: 100px");
  });

  it("renders Panel with header and content", () => {
    const wrapper = mount(Panel, {
      props: { header: "Panel Title" },
      slots: { default: "Inner body" },
    });
    expect(wrapper.find(".rk-panel__header").text()).toBe("Panel Title");
    expect(wrapper.text()).toContain("Inner body");
  });

  it("renders Timeline events", () => {
    const wrapper = mount(Timeline, {
      props: {
        value: [
          { status: "Ordered", date: "2026-10-10" },
          { status: "Shipped", date: "2026-10-11" },
        ],
      },
    });
    expect(wrapper.classes()).toContain("rk-timeline");
    expect(wrapper.findAll(".rk-timeline__event")).toHaveLength(2);
    expect(wrapper.text()).toContain("Ordered");
    expect(wrapper.text()).toContain("Shipped");
  });

  it("renders Breadcrumb items", () => {
    const wrapper = mount(Breadcrumb, {
      props: {
        home: { url: "/" },
        model: [{ label: "Docs", url: "/docs" }, { label: "Vue3" }],
      },
    });
    expect(wrapper.classes()).toContain("rk-breadcrumb");
    expect(wrapper.text()).toContain("Docs");
    expect(wrapper.text()).toContain("Vue3");
  });

  it("renders Steps items", () => {
    const wrapper = mount(Steps, {
      props: {
        model: [{ label: "Step 1" }, { label: "Step 2" }],
        activeStep: 0,
      },
    });
    expect(wrapper.classes()).toContain("rk-steps");
    expect(wrapper.text()).toContain("Step 1");
  });

  it("renders Toolbar slots", () => {
    const wrapper = mount(Toolbar, {
      slots: {
        start: "<button>New</button>",
        end: "<button>Save</button>",
      },
    });
    expect(wrapper.classes()).toContain("rk-toolbar");
    expect(wrapper.text()).toContain("New");
    expect(wrapper.text()).toContain("Save");
  });

  it("renders DataView with items", () => {
    const wrapper = mount(DataView, {
      props: {
        value: [{ id: 1, name: "Item A" }],
      },
      slots: {
        item: ({ data }) => h("div", {}, (data as { name: string }).name),
      },
    });
    expect(wrapper.classes()).toContain("rk-dataview");
    expect(wrapper.text()).toContain("Item A");
  });

  it("renders Image with src and alt", () => {
    const wrapper = mount(Image, { props: { src: "/test.png", alt: "Test" } });
    expect(wrapper.classes()).toContain("rk-image");
    expect(wrapper.find("img").attributes("src")).toBe("/test.png");
  });

  it("renders InlineMessage with severity", () => {
    const wrapper = mount(InlineMessage, {
      props: { severity: "warn" },
      slots: { default: "Warning note" },
    });
    expect(wrapper.classes()).toContain("rk-inlinemessage");
    expect(wrapper.text()).toContain("Warning note");
  });

  it("renders Password with mask toggling and emits update:modelValue", async () => {
    const wrapper = mount(Password, { props: { modelValue: "secret" } });
    const input = wrapper.find("input");
    expect(input.attributes("type")).toBe("password");
    await input.setValue("newsecret");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual(["newsecret"]);

    const toggleBtn = wrapper.find("button");
    await toggleBtn.trigger("click");
    expect(input.attributes("type")).toBe("text");
  });

  it("renders MultiSelect and shows summary count", () => {
    const wrapper = mount(MultiSelect, {
      props: {
        modelValue: ["a", "b"],
        options: [
          { label: "A", value: "a" },
          { label: "B", value: "b" },
        ],
      },
    });
    expect(wrapper.classes()).toContain("rk-multiselect");
    expect(wrapper.text()).toContain("2 items selected");
  });

  it("renders Rating stars and emits rating click", async () => {
    const wrapper = mount(Rating, { props: { modelValue: 3 } });
    expect(wrapper.classes()).toContain("rk-rating");
    const buttons = wrapper.findAll("button");
    expect(buttons).toHaveLength(5);
    await buttons[4].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([5]);
  });

  it("renders Carousel navigation", async () => {
    const wrapper = mount(Carousel, {
      props: {
        value: ["Slide 1", "Slide 2", "Slide 3"],
        numVisible: 1,
      },
    });
    expect(wrapper.classes()).toContain("rk-carousel");
    expect(wrapper.text()).toContain("Slide 1");
  });

  it("renders Knob with svg gauge", () => {
    const wrapper = mount(Knob, { props: { modelValue: 60 } });
    expect(wrapper.classes()).toContain("rk-knob");
    expect(wrapper.text()).toContain("60");
    expect(wrapper.find("svg").exists()).toBe(true);
  });

  it("renders compound Tabs, TabList, Tab, TabPanels, TabPanel correctly", async () => {
    const Comp = {
      template: `
        <Tabs value="tab1">
          <TabList>
            <Tab value="tab1">Tab 1</Tab>
            <Tab value="tab2">Tab 2</Tab>
          </TabList>
          <TabPanels>
            <TabPanel value="tab1">Content 1</TabPanel>
            <TabPanel value="tab2">Content 2</TabPanel>
          </TabPanels>
        </Tabs>
      `,
      components: { Tabs, TabList, Tab, TabPanels, TabPanel },
    };
    const wrapper = mount(Comp);
    expect(wrapper.text()).toContain("Tab 1");
    expect(wrapper.text()).toContain("Tab 2");
    expect(wrapper.text()).toContain("Content 1");
    expect(wrapper.text()).toContain("Content 2");

    const tabs = wrapper.findAll('button[role="tab"]');
    expect(tabs[0].attributes("aria-selected")).toBe("true");
    expect(tabs[1].attributes("aria-selected")).toBe("false");

    await tabs[1].trigger("click");
    expect(tabs[0].attributes("aria-selected")).toBe("false");
    expect(tabs[1].attributes("aria-selected")).toBe("true");
  });
});
