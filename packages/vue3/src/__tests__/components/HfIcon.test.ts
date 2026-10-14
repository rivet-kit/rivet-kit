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

  it("renders external icons from Pictogrammers / @mdi/js and custom registries", async () => {
    const { registerIcon } = await import("../../icons/iconRegistry");
    const mdiPath =
      "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z";

    registerIcon("mdi:rocket", mdiPath);

    // 1. Direct path prop
    const pathWrapper = mount(HfIcon, { props: { path: mdiPath } });
    expect(pathWrapper.find("path").attributes("d")).toBe(mdiPath);

    // 2. Direct path in name prop (auto-detected SVG path)
    const autopathWrapper = mount(HfIcon, { props: { name: mdiPath } });
    expect(autopathWrapper.find("path").attributes("d")).toBe(mdiPath);

    // 3. Registered icon from external library
    const registeredWrapper = mount(HfIcon, { props: { name: "mdi:rocket" } });
    expect(registeredWrapper.find("path").attributes("d")).toBe(mdiPath);

    // 4. Custom viewBox
    const vbWrapper = mount(HfIcon, { props: { path: mdiPath, viewBox: "0 0 32 32" } });
    expect(vbWrapper.find("svg").attributes("viewBox")).toBe("0 0 32 32");
  });
});
