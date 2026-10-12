import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import HerbfulLogo from "../../components/HerbfulLogo.vue";

describe("HerbfulLogo", () => {
  it("renders the Herbful wordmark and an svg leaf icon at the default md size", () => {
    const wrapper = mount(HerbfulLogo);
    expect(wrapper.text()).toBe("Herbful");
    const svg = wrapper.find("svg");
    expect(svg.attributes("width")).toBe("36px");
    expect(svg.attributes("height")).toBe("36px");
  });

  it.each([
    ["sm", "24px"],
    ["md", "36px"],
    ["lg", "48px"],
    ["xl", "64px"],
  ] as const)("sizes the icon and wordmark for size=%s", (size, px) => {
    const wrapper = mount(HerbfulLogo, { props: { size } });
    expect(wrapper.find("svg").attributes("width")).toBe(px);
    const wordmark = wrapper.find("span span").element as HTMLElement;
    expect(wordmark.style.fontSize).toBe(px);
  });

  it("does not force a text color for the default variant", () => {
    const wrapper = mount(HerbfulLogo, { props: { variant: "default" } });
    expect(wrapper.element.style.color).toBe("");
  });

  it.each(["light", "dark"] as const)(
    "forces an explicit text color for the %s variant",
    (variant) => {
      const wrapper = mount(HerbfulLogo, { props: { variant } });
      expect(wrapper.element.style.color).not.toBe("");
    },
  );
});
