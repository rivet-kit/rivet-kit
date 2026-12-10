import { afterEach, describe, it, expect } from "vitest";
import { mount, type VueWrapper } from "@vue/test-utils";
import MultiSelect from "../../components/MultiSelect.vue";

const mounted: VueWrapper[] = [];
function mountMS(props: Record<string, unknown>) {
  const w = mount(MultiSelect, { props, attachTo: document.body });
  mounted.push(w);
  return w;
}

afterEach(() => {
  mounted.splice(0).forEach((w) => w.unmount());
});

describe("MultiSelect.vue", () => {
  const options = [
    { label: "Alpha", value: "opt1" },
    { label: "Beta", value: "opt2" },
    { label: "Gamma", value: "opt3" },
  ];

  it("renders with placeholder when empty", () => {
    const wrapper = mountMS({ options, placeholder: "Pick options", modelValue: [] });
    expect(wrapper.find(".hf-multiselect__label").text()).toBe("Pick options");
  });

  it("opens teleported panel on trigger click, selects item, and closes on outside click", async () => {
    const wrapper = mountMS({ options, modelValue: ["opt1"] });
    const trigger = wrapper.find(".hf-multiselect__trigger");
    expect(document.body.querySelector(".hf-multiselect__panel")).toBeNull();

    await trigger.trigger("click");
    const panel = document.body.querySelector(".hf-multiselect__panel");
    expect(panel).not.toBeNull();

    const items = panel?.querySelectorAll(".hf-multiselect__item") ?? [];
    expect(items.length).toBe(3);
    items[1].dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await wrapper.vm.$nextTick();

    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([["opt1", "opt2"]]);

    // Outside click closes panel
    document.body.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await wrapper.vm.$nextTick();
    expect(document.body.querySelector(".hf-multiselect__panel")).toBeNull();
  });

  it("renders inline when teleport is false and unselects an already selected item", async () => {
    const wrapper = mountMS({ options, modelValue: ["opt1", "opt2"], teleport: false });
    await wrapper.find(".hf-multiselect__trigger").trigger("click");
    const items = wrapper.findAll(".hf-multiselect__item");
    await items[0].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([["opt2"]]);
  });

  it("supports full WAI-ARIA keyboard navigation (ArrowDown, ArrowUp, Home, End, Space, typeahead, Escape, Tab)", async () => {
    const wrapper = mountMS({ options, modelValue: [], teleport: false });
    const trigger = wrapper.find(".hf-multiselect__trigger");

    await trigger.trigger("keydown", { key: "ArrowDown" });
    expect(wrapper.find(".hf-multiselect__panel").exists()).toBe(true);
    expect(trigger.attributes("aria-activedescendant")).toContain("-opt-0");

    await trigger.trigger("keydown", { key: "ArrowDown" });
    expect(trigger.attributes("aria-activedescendant")).toContain("-opt-1");

    await trigger.trigger("keydown", { key: "End" });
    expect(trigger.attributes("aria-activedescendant")).toContain("-opt-2");

    await trigger.trigger("keydown", { key: "Home" });
    expect(trigger.attributes("aria-activedescendant")).toContain("-opt-0");

    await trigger.trigger("keydown", { key: "g" });
    expect(trigger.attributes("aria-activedescendant")).toContain("-opt-2");

    await trigger.trigger("keydown", { key: " " });
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([["opt3"]]);

    await trigger.trigger("keydown", { key: "Escape" });
    expect(wrapper.find(".hf-multiselect__panel").exists()).toBe(false);
    expect(document.activeElement).toBe(trigger.element);

    await trigger.trigger("keydown", { key: "ArrowUp" });
    expect(wrapper.find(".hf-multiselect__panel").exists()).toBe(true);
    await trigger.trigger("keydown", { key: "Tab" });
    expect(wrapper.find(".hf-multiselect__panel").exists()).toBe(false);
  });

  it("supports showClear, display='chip', filter, and string primitive options", async () => {
    const wrapper = mountMS({
      options: ["React", "Vue", "Solid"],
      modelValue: ["React"],
      display: "chip",
      showClear: true,
      filter: true,
      teleport: false,
    });

    expect(wrapper.find(".hf-multiselect__chips").text()).toContain("React");
    await wrapper.find(".hf-multiselect__clear").trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([[]]);

    await wrapper.find(".hf-multiselect__trigger").trigger("click");
    const filterInput = wrapper.find(".hf-multiselect__filter");
    await filterInput.setValue("Vue");
    expect(wrapper.findAll(".hf-multiselect__item").length).toBe(1);
    await wrapper.find(".hf-multiselect__item").trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[1]).toEqual([["React", "Vue"]]);
  });
});
