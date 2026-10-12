import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { createI18n } from "vue-i18n";
import AdBanner from "../../components/AdBanner.vue";

const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: "en",
  messages: {
    en: {
      ads: {
        support: "Support Herbful",
        remove_with_premium: "Remove ads with Premium",
      },
    },
  },
});

const global = { plugins: [i18n] };

describe("AdBanner", () => {
  it("renders the support message and premium link when not premium", () => {
    const wrapper = mount(AdBanner, { props: { placement: "header" }, global });
    expect(wrapper.text()).toContain("Support Herbful");
    expect(wrapper.text()).toContain("Remove ads with Premium");
    expect(wrapper.find("a[href='#premium']").exists()).toBe(true);
  });

  it("renders nothing when isPremium is true", () => {
    const wrapper = mount(AdBanner, { props: { placement: "header", isPremium: true }, global });
    expect(wrapper.find("div").exists()).toBe(false);
    expect(wrapper.text()).toBe("");
  });

  it("applies a placement-specific modifier class", () => {
    const wrapper = mount(AdBanner, { props: { placement: "sidebar" }, global });
    expect(wrapper.classes()).toContain("ad-banner--sidebar");
  });

  it.each(["header", "sidebar", "inline", "footer"] as const)(
    "applies the ad-banner--%s modifier class for that placement",
    (placement) => {
      const wrapper = mount(AdBanner, { props: { placement }, global });
      expect(wrapper.classes()).toContain(`ad-banner--${placement}`);
    },
  );
});
