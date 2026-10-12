import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import { createI18n } from "vue-i18n";
import type { Herb } from "@herbful/shared-types";
import HerbCard from "../../components/HerbCard.vue";

const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: "en",
  messages: {
    en: {
      herb_library: {
        add_to_mix: "Add to mix",
        remove_from_mix: "Remove from mix",
        compounds_label: "Compounds",
      },
      offline: {
        available: "Offline available",
      },
      mood: {
        relaxing: "Relaxing",
      },
    },
  },
});

const baseHerb: Herb = {
  id: "lavender",
  name: { en: "Lavender", de: "Lavendel", fr: "Lavande" },
  botanicalName: "Lavandula angustifolia",
  idealTempMin: 130,
  idealTempMax: 160,
  effect: { en: "Relaxing herb", de: "Entspannend", fr: "Relaxant" },
  tip: { en: "Best at low heat", de: "Am besten bei niedriger Hitze", fr: "Idéal à basse température" },
  symptoms: [{ id: "stress", label: { en: "Stress", de: "Stress", fr: "Stress" } }],
  compounds: [{ name: "Linalool", start: 120 }],
  moods: ["relaxing"],
};

function makeGlobal() {
  return {
    plugins: [i18n],
    stubs: {
      RouterLink: { template: "<a><slot /></a>" },
    },
  };
}

describe("HerbCard", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the herb name, botanical name and temperature range", () => {
    const wrapper = mount(HerbCard, {
      props: { herb: baseHerb, isSelected: false },
      global: makeGlobal(),
    });
    expect(wrapper.text()).toContain("Lavender");
    expect(wrapper.text()).toContain("Lavandula angustifolia");
    expect(wrapper.text()).toContain("130");
    expect(wrapper.text()).toContain("160°C");
  });

  it("renders the herb effect text and mood tags", () => {
    const wrapper = mount(HerbCard, {
      props: { herb: baseHerb, isSelected: false },
      global: makeGlobal(),
    });
    expect(wrapper.text()).toContain("Relaxing herb");
    expect(wrapper.text()).toContain("Relaxing");
  });

  it("does not render a SafetyBadge when vaporizableStatus is not provided", () => {
    const wrapper = mount(HerbCard, {
      props: { herb: baseHerb, isSelected: false },
      global: makeGlobal(),
    });
    expect(wrapper.text()).not.toContain("Safe");
  });

  it("shows the add-to-mix label when isSelected is false", () => {
    const wrapper = mount(HerbCard, {
      props: { herb: baseHerb, isSelected: false },
      global: makeGlobal(),
    });
    expect(wrapper.text()).toContain("Add to mix");
  });

  it("shows the remove-from-mix label when isSelected is true", () => {
    const wrapper = mount(HerbCard, {
      props: { herb: baseHerb, isSelected: true },
      global: makeGlobal(),
    });
    expect(wrapper.text()).toContain("Remove from mix");
  });

  it("emits toggle with the herb id when the add/remove button is clicked", async () => {
    const wrapper = mount(HerbCard, {
      props: { herb: baseHerb, isSelected: false },
      global: makeGlobal(),
    });
    const buttons = wrapper.findAll("button");
    // buttons[0] = expand compounds toggle, buttons[1] = add/remove-to-mix toggle
    await buttons[1].trigger("click");
    expect(wrapper.emitted("toggle")).toEqual([["lavender"]]);
  });

  it("does not render compounds until the compounds toggle is clicked", async () => {
    const wrapper = mount(HerbCard, {
      props: { herb: baseHerb, isSelected: false },
      global: makeGlobal(),
    });
    expect(wrapper.text()).not.toContain("Linalool");

    const buttons = wrapper.findAll("button");
    await buttons[0].trigger("click");

    expect(wrapper.text()).toContain("Linalool");
    expect(wrapper.text()).toContain("Best at low heat");
  });

  it("renders a warning callout only when herb.warning is set", () => {
    const withWarning: Herb = {
      ...baseHerb,
      warning: {
        en: "Not for pregnant users",
        de: "Nicht für Schwangere",
        fr: "Non recommandé pendant la grossesse",
      },
    };
    const withoutWarning = mount(HerbCard, {
      props: { herb: baseHerb, isSelected: false },
      global: makeGlobal(),
    });
    expect(withoutWarning.text()).not.toContain("Not for pregnant users");

    const withWarningWrapper = mount(HerbCard, {
      props: { herb: withWarning, isSelected: false },
      global: makeGlobal(),
    });
    expect(withWarningWrapper.text()).toContain("Not for pregnant users");
  });

  it("does not show the offline-available tag for non-premium herbs", async () => {
    const wrapper = mount(HerbCard, {
      props: { herb: baseHerb, isSelected: false, isPremium: false },
      global: makeGlobal(),
    });
    await wrapper.vm.$nextTick();
    expect(wrapper.text()).not.toContain("Offline available");
  });

  describe("offline availability (premium)", () => {
    afterEach(() => vi.unstubAllGlobals());

    it("shows the offline tag when the herb-data cache exists", async () => {
      vi.stubGlobal("caches", { has: vi.fn().mockResolvedValue(true) });
      const wrapper = mount(HerbCard, { props: { herb: baseHerb, isSelected: false, isPremium: true }, global: makeGlobal() });
      await flushPromises();
      expect(wrapper.text()).toContain("Offline available");
    });

    it("hides the offline tag when the Cache API is unavailable", async () => {
      vi.stubGlobal("caches", { has: vi.fn().mockRejectedValue(new Error("no caches")) });
      const wrapper = mount(HerbCard, { props: { herb: baseHerb, isSelected: false, isPremium: true }, global: makeGlobal() });
      await flushPromises();
      expect(wrapper.text()).not.toContain("Offline available");
    });
  });
});
