import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { createI18n } from "vue-i18n";
import type { HerbMood } from "@herbful/shared-types";
import MoodTag from "../../components/MoodTag.vue";

const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: "en",
  messages: {
    en: {
      mood: {
        relaxing: "Relaxing",
        uplifting: "Uplifting",
        aphrodisiac: "Aphrodisiac",
      },
    },
  },
});

const global = { plugins: [i18n] };

describe("MoodTag", () => {
  it("renders the translated label for the given mood", () => {
    const wrapper = mount(MoodTag, { props: { mood: "relaxing" as HerbMood }, global });
    expect(wrapper.text()).toBe("Relaxing");
  });

  it("applies mood-specific color classes", () => {
    const relaxing = mount(MoodTag, { props: { mood: "relaxing" as HerbMood }, global });
    const uplifting = mount(MoodTag, { props: { mood: "uplifting" as HerbMood }, global });
    expect(relaxing.classes().join(" ")).toContain("emerald");
    expect(uplifting.classes().join(" ")).toContain("amber");
  });

  it("switches label and classes when the mood prop changes", async () => {
    const wrapper = mount(MoodTag, { props: { mood: "relaxing" as HerbMood }, global });
    expect(wrapper.text()).toBe("Relaxing");

    await wrapper.setProps({ mood: "aphrodisiac" as HerbMood });
    expect(wrapper.text()).toBe("Aphrodisiac");
    expect(wrapper.classes().join(" ")).toContain("rose");
  });
});
