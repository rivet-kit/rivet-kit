import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import MultiSelect from "../../components/MultiSelect.vue";

describe("MultiSelect.vue", () => {
  const options = [
    { label: "Option 1", value: "opt1" },
    { label: "Option 2", value: "opt2" },
    { label: "Option 3", value: "opt3" },
  ];

  it("renders with placeholder when empty", () => {
    const wrapper = mount(MultiSelect, {
      props: {
        options,
        placeholder: "Pick options",
        modelValue: [],
      },
    });

    expect(wrapper.find(".hf-multiselect__label").text()).toBe("Pick options");
  });

  it("opens panel on trigger click and emits update:modelValue on item select", async () => {
    const wrapper = mount(MultiSelect, {
      props: {
        options,
        modelValue: ["opt1"],
      },
    });

    const trigger = wrapper.find(".hf-multiselect__trigger");
    expect(wrapper.find(".hf-multiselect__panel").exists()).toBe(false);

    // Open panel
    await trigger.trigger("click");
    expect(wrapper.find(".hf-multiselect__panel").exists()).toBe(true);

    // Select second option
    const items = wrapper.findAll(".hf-multiselect__item");
    expect(items.length).toBe(3);
    await items[1].trigger("click");

    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([["opt1", "opt2"]]);
  });

  it("unselects an already selected item", async () => {
    const wrapper = mount(MultiSelect, {
      props: {
        options,
        modelValue: ["opt1", "opt2"],
      },
    });

    await wrapper.find(".hf-multiselect__trigger").trigger("click");
    const items = wrapper.findAll(".hf-multiselect__item");

    // Click first item to deselect
    await items[0].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([["opt2"]]);
  });

  it("supports keyboard navigation on trigger (Enter, Space, Down, Esc)", async () => {
    const wrapper = mount(MultiSelect, {
      props: {
        options,
        modelValue: [],
      },
    });

    const trigger = wrapper.find(".hf-multiselect__trigger");
    await trigger.trigger("keydown.enter");
    expect(wrapper.find(".hf-multiselect__panel").exists()).toBe(true);

    await trigger.trigger("keydown.esc");
    expect(wrapper.find(".hf-multiselect__panel").exists()).toBe(false);

    await trigger.trigger("keydown.space");
    expect(wrapper.find(".hf-multiselect__panel").exists()).toBe(true);

    const items = wrapper.findAll(".hf-multiselect__item");
    await items[0].trigger("keydown.enter");
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
  });

  it("supports string primitive options array", async () => {
    const stringOpts = ["React", "Vue", "Solid"];
    const wrapper = mount(MultiSelect, {
      props: {
        options: stringOpts,
        modelValue: ["React"],
      },
    });

    await wrapper.find(".hf-multiselect__trigger").trigger("click");
    const items = wrapper.findAll(".hf-multiselect__item");
    expect(items[0].text()).toContain("React");
    expect(items[1].text()).toContain("Vue");

    await items[1].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([["React", "Vue"]]);
  });
});
