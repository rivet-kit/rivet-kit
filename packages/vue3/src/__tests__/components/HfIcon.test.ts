import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import type { IconName, IconToken } from "../../icons/icon.types";
import HfIcon from "../../components/HfIcon.vue";

describe("HfIcon", () => {
  it("renders an svg with the default size and decorative aria-hidden", () => {
    const wrapper = mount(HfIcon, { props: { name: "warning" as IconName } });
    const svg = wrapper.find("svg");
    expect(svg.exists()).toBe(true);
    expect(svg.attributes("width")).toBe("20px");
    expect(svg.attributes("height")).toBe("20px");
    expect(svg.attributes("aria-hidden")).toBe("true");
    expect(svg.attributes("role")).toBeUndefined();
  });

  it("resolves size as pixels when given a number, and passes through strings as-is", () => {
    const numeric = mount(HfIcon, { props: { name: "check" as IconName, size: 32 } });
    expect(numeric.find("svg").attributes("width")).toBe("32px");

    const stringSize = mount(HfIcon, { props: { name: "check" as IconName, size: "1.5rem" } });
    expect(stringSize.find("svg").attributes("width")).toBe("1.5rem");
  });

  it("resolves the icon via a token when no name is given", () => {
    const wrapper = mount(HfIcon, { props: { token: "user.favorites" as IconToken } });
    // "user.favorites" maps to the "heart" icon in iconRegistry.
    expect(wrapper.html()).toContain("M12 20.8c-4.7-3.7-7.5-6.3-7.5-9.7");
  });

  it("falls back to the generic icon when neither name nor token is given", () => {
    const wrapper = mount(HfIcon);
    expect(wrapper.find("circle").exists()).toBe(true);
  });

  it("sets role=img and an aria-label when decorative is false", () => {
    const wrapper = mount(HfIcon, {
      props: { name: "warning" as IconName, decorative: false, ariaLabel: "Warning" },
    });
    const svg = wrapper.find("svg");
    expect(svg.attributes("role")).toBe("img");
    expect(svg.attributes("aria-label")).toBe("Warning");
    expect(svg.attributes("aria-hidden")).toBe("false");
  });

  it("falls back to a generic aria-label when decorative is false but no ariaLabel is given", () => {
    const wrapper = mount(HfIcon, { props: { name: "warning" as IconName, decorative: false } });
    expect(wrapper.find("svg").attributes("aria-label")).toBe("icon");
  });
});
