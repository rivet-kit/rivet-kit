import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import type { Compound, SupportedLocale } from "@herbful/shared-types";
import CompoundBadge from "../../components/CompoundBadge.vue";

const baseCompound: Compound = {
  name: "Linalool",
  start: 120,
};

describe("CompoundBadge", () => {
  it("renders the compound name and start temperature", () => {
    const wrapper = mount(CompoundBadge, {
      props: { compound: baseCompound, locale: "en" as SupportedLocale },
    });
    expect(wrapper.text()).toContain("Linalool");
    expect(wrapper.text()).toContain("120°C");
  });

  it("does not render a chemical-class tag when chemicalClass is absent", () => {
    const wrapper = mount(CompoundBadge, {
      props: { compound: baseCompound, locale: "en" as SupportedLocale },
    });
    expect(wrapper.text()).not.toContain("Monoterpene");
  });

  it("renders the localized chemical class, effect and description when present", () => {
    const compound: Compound = {
      ...baseCompound,
      chemicalClass: { en: "Monoterpene", de: "Monoterpen", fr: "Monoterpène" },
      effect: { en: "Calming", de: "Beruhigend", fr: "Apaisant" },
      description: {
        en: "A floral terpene.",
        de: "Ein blumiges Terpen.",
        fr: "Un terpène floral.",
      },
    };
    const wrapper = mount(CompoundBadge, {
      props: { compound, locale: "en" as SupportedLocale },
    });
    expect(wrapper.text()).toContain("Monoterpene");
    expect(wrapper.text()).toContain("Calming");
    expect(wrapper.text()).toContain("A floral terpene.");
  });

  it("does not render a ConcentrationRing when level is not provided", () => {
    const wrapper = mount(CompoundBadge, {
      props: { compound: baseCompound, locale: "en" as SupportedLocale },
    });
    expect(wrapper.find("[title]").exists()).toBe(false);
  });

  it("renders a ConcentrationRing mapped to the correct concentration when level is provided", () => {
    const wrapper = mount(CompoundBadge, {
      props: { compound: baseCompound, level: 4, locale: "en" as SupportedLocale },
    });
    const ring = wrapper.find("[title]");
    expect(ring.exists()).toBe(true);
    expect(ring.attributes("title")).toBe("very-major");
  });
});
