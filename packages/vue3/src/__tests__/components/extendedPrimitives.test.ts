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
    expect(wrapper.classes()).toContain("hf-badge--success");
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
    expect(wrapper.classes()).toContain("hf-divider--dashed");
    expect(wrapper.text()).toContain("OR");
  });

  it("renders Fieldset with legend and toggles collapsed state", async () => {
    const wrapper = mount(Fieldset, {
      props: { legend: "Details", toggleable: true },
      slots: { default: "Content" },
    });
    expect(wrapper.find("legend").text()).toContain("Details");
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

  it("renders Panel with header, content, and supports toggleable collapse", async () => {
    const wrapper = mount(Panel, {
      props: { header: "Panel Title", toggleable: true },
      slots: { default: "Inner body" },
    });
    expect(wrapper.find(".rk-panel__header").text()).toContain("Panel Title");
    expect(wrapper.text()).toContain("Inner body");

    await wrapper.find(".rk-panel__header").trigger("click");
    expect(wrapper.find(".rk-panel__content").exists()).toBe(false);

    await wrapper.find(".rk-panel__header").trigger("click");
    expect(wrapper.find(".rk-panel__content").exists()).toBe(true);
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

  it("renders DataView with items and supports grid layout", () => {
    const wrapper = mount(DataView, {
      props: {
        value: [{ id: 1, name: "Item A" }],
        layout: "grid",
      },
      slots: {
        item: ({ data }) => h("div", {}, (data as { name: string }).name),
      },
    });
    expect(wrapper.classes()).toContain("rk-dataview");
    expect(wrapper.text()).toContain("Item A");

    const fallback = mount(DataView, { props: { value: ["Raw item"] } });
    expect(fallback.text()).toContain("Raw item");
  });

  it("renders Image with src and alt", () => {
    const wrapper = mount(Image, { props: { src: "/test.png", alt: "Test" } });
    expect(wrapper.classes()).toContain("rk-image");
    expect(wrapper.find("img").attributes("src")).toBe("/test.png");
  });

  it("renders InlineMessage with severity and text prop", () => {
    const wrapper = mount(InlineMessage, {
      props: { severity: "error", text: "Error prop text" },
    });
    expect(wrapper.classes()).toContain("rk-inlinemessage");
    expect(wrapper.text()).toContain("Error prop text");

    const sec = mount(InlineMessage, { props: { severity: "secondary", text: "Secondary" } });
    expect(sec.classes()).toContain("hf-inline-message--secondary");

    const con = mount(InlineMessage, { props: { severity: "contrast", text: "Contrast" } });
    expect(con.classes()).toContain("hf-inline-message--contrast");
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

  it("renders MultiSelect, toggles dropdown and selects items", async () => {
    const wrapper = mount(MultiSelect, {
      props: {
        modelValue: ["a"],
        options: [
          { label: "Option A", value: "a" },
          { label: "Option B", value: "b" },
        ],
        teleport: false,
      },
    });
    expect(wrapper.classes()).toContain("rk-multiselect");
    expect(wrapper.text()).toContain("Option A");

    const combobox = wrapper.find('[role="combobox"]');
    await combobox.trigger("click");
    expect(wrapper.find('[role="listbox"]').exists()).toBe(true);

    const options = wrapper.findAll('[role="option"]');
    await options[1].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([["a", "b"]]);

    await combobox.trigger("keydown.esc");
    expect(wrapper.find('[role="listbox"]').exists()).toBe(false);
  });

  it("renders Rating stars and emits rating click", async () => {
    const wrapper = mount(Rating, { props: { modelValue: 3 } });
    expect(wrapper.classes()).toContain("rk-rating");
    const buttons = wrapper.findAll("button");
    expect(buttons).toHaveLength(5);
    await buttons[4].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([5]);
  });

  it("renders Carousel navigation with next/prev and circular wrapping", async () => {
    const wrapper = mount(Carousel, {
      props: {
        value: ["Slide 1", "Slide 2", "Slide 3"],
        numVisible: 1,
        circular: true,
      },
    });
    expect(wrapper.classes()).toContain("rk-carousel");
    expect(wrapper.text()).toContain("Slide 1");

    const buttons = wrapper.findAll("button");
    const prevBtn = buttons[0];
    const nextBtn = buttons[1];

    await nextBtn.trigger("click");
    expect(wrapper.text()).toContain("Slide 2");

    await prevBtn.trigger("click");
    expect(wrapper.text()).toContain("Slide 1");

    // Circular prev wrapping to last slide
    await prevBtn.trigger("click");
    expect(wrapper.text()).toContain("Slide 3");

    // Circular next wrapping to first slide
    await nextBtn.trigger("click");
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
