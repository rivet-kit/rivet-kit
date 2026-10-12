import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import StatsCard from "../../components/StatsCard.vue";
import HfIcon from "../../components/HfIcon.vue";

describe("StatsCard", () => {
  it("renders the label and value", () => {
    const wrapper = mount(StatsCard, { props: { label: "Items logged", value: 42 } });
    expect(wrapper.text()).toContain("Items logged");
    expect(wrapper.text()).toContain("42");
  });

  it("renders string values as-is", () => {
    const wrapper = mount(StatsCard, { props: { label: "Status", value: "Active" } });
    expect(wrapper.text()).toContain("Active");
  });

  it("defaults to the chartBar icon and default color swatch", () => {
    const wrapper = mount(StatsCard, { props: { label: "Total", value: 1 } });
    expect(wrapper.findComponent(HfIcon).props("name")).toBe("chartBar");
    expect(wrapper.find(".w-9.h-9").classes()).toContain("bg-slate-800");
  });

  it("passes a custom icon name through when provided", () => {
    const wrapper = mount(StatsCard, { props: { label: "Total", value: 1, icon: "heart" } });
    expect(wrapper.findComponent(HfIcon).props("name")).toBe("heart");
  });

  it.each([
    ["green", "bg-green-900/50"],
    ["amber", "bg-amber-900/50"],
    ["red", "bg-red-900/50"],
  ] as const)("applies the %s color swatch class", (color, swatchClass) => {
    const wrapper = mount(StatsCard, { props: { label: "Total", value: 1, color } });
    expect(wrapper.find(".w-9.h-9").classes()).toContain(swatchClass);
  });

  it("adds a highlight ring when highlight is true", () => {
    const withHighlight = mount(StatsCard, {
      props: { label: "Total", value: 1, highlight: true },
    });
    const withoutHighlight = mount(StatsCard, { props: { label: "Total", value: 1 } });
    expect(withHighlight.classes().join(" ")).toContain("ring-amber-500/50");
    expect(withoutHighlight.classes().join(" ")).not.toContain("ring-amber-500/50");
  });

  it("falls back to chartBar for a blank icon and keeps the last token of a class list", () => {
    expect(
      mount(StatsCard, { props: { label: "x", value: 1, icon: "   " } })
        .findComponent(HfIcon)
        .props("name"),
    ).toBe("chartBar");
    expect(
      mount(StatsCard, { props: { label: "x", value: 1, icon: "icon heart" } })
        .findComponent(HfIcon)
        .props("name"),
    ).toBe("heart");
  });
});
