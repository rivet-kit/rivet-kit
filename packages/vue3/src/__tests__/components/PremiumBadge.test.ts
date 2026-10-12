import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import PremiumBadge from "../../components/PremiumBadge.vue";

describe("PremiumBadge", () => {
  it("renders nothing when isPremium is not set", () => {
    const wrapper = mount(PremiumBadge);
    expect(wrapper.find("span").exists()).toBe(false);
  });

  it("renders nothing when isPremium is false", () => {
    const wrapper = mount(PremiumBadge, { props: { isPremium: false } });
    expect(wrapper.find("span").exists()).toBe(false);
  });

  it("renders the Premium label and icon when isPremium is true", () => {
    const wrapper = mount(PremiumBadge, { props: { isPremium: true } });
    expect(wrapper.find("span").exists()).toBe(true);
    expect(wrapper.text()).toContain("Premium");
    expect(wrapper.find("svg").exists()).toBe(true);
  });

  it("toggles visibility reactively when isPremium changes", async () => {
    const wrapper = mount(PremiumBadge, { props: { isPremium: false } });
    expect(wrapper.find("span").exists()).toBe(false);

    await wrapper.setProps({ isPremium: true });
    expect(wrapper.find("span").exists()).toBe(true);
  });
});
