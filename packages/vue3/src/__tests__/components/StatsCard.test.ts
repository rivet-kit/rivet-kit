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
    expect(wrapper.find(".hf-stats-card__icon").attributes("style")).toContain(
      "rgba(23, 49, 36, 0.06)",
    );
  });

  it("passes a custom icon name through when provided", () => {
    const wrapper = mount(StatsCard, { props: { label: "Total", value: 1, icon: "heart" } });
    expect(wrapper.findComponent(HfIcon).props("name")).toBe("heart");
  });

  it.each([
    ["green", "rgba(34, 197, 94, 0.12)"],
    ["amber", "rgba(245, 158, 11, 0.12)"],
    ["red", "rgba(239, 68, 68, 0.12)"],
  ] as const)("applies the %s color swatch class", (color, swatchBg) => {
    const wrapper = mount(StatsCard, { props: { label: "Total", value: 1, color } });
    expect(wrapper.find(".hf-stats-card__icon").attributes("style")).toContain(swatchBg);
  });

  it("adds a highlight ring when highlight is true", () => {
    const withHighlight = mount(StatsCard, {
      props: { label: "Total", value: 1, highlight: true },
    });
    const withoutHighlight = mount(StatsCard, { props: { label: "Total", value: 1 } });
    expect(withHighlight.classes()).toContain("hf-stats-card--highlight");
    expect(withoutHighlight.classes()).not.toContain("hf-stats-card--highlight");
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
