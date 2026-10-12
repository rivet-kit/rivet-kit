import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { createI18n } from "vue-i18n";
import type { VaporizableStatus } from "@herbful/shared-types";
import SafetyBadge from "../../components/SafetyBadge.vue";

const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: "en",
  messages: {
    en: {
      herb: {
        safety: {
          yes: "Safe to vaporize",
          partial: "Partially safe",
          caution: "Use with caution",
          no: "Do not vaporize",
        },
      },
    },
  },
});

const global = { plugins: [i18n] };

describe("SafetyBadge", () => {
  it.each([
    ["yes", "Safe to vaporize", "emerald"],
    ["partial", "Partially safe", "amber"],
    ["caution", "Use with caution", "orange"],
    ["no", "Do not vaporize", "red"],
  ] as const)("renders %s status with the correct label and color classes", (status, label, colorClass) => {
    const wrapper = mount(SafetyBadge, {
      props: { vaporizableStatus: status as VaporizableStatus },
      global,
    });
    expect(wrapper.text()).toContain(label);
    expect(wrapper.find("span").classes().join(" ")).toContain(colorClass);
  });

  it("renders an HfIcon inside the badge", () => {
    const wrapper = mount(SafetyBadge, {
      props: { vaporizableStatus: "yes" as VaporizableStatus },
      global,
    });
    expect(wrapper.find("svg").exists()).toBe(true);
  });
});
