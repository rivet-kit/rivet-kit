import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import type { Symptom, SupportedLocale } from "@herbful/shared-types";
import SymptomTag from "../../components/SymptomTag.vue";

const symptom: Symptom = {
  id: "insomnia",
  label: { en: "Insomnia", de: "Schlaflosigkeit", fr: "Insomnie" },
};

describe("SymptomTag", () => {
  it("renders the label in the given locale", () => {
    const wrapper = mount(SymptomTag, { props: { symptom, locale: "en" as SupportedLocale } });
    expect(wrapper.text()).toBe("Insomnia");
  });

  it("re-resolves the label when locale changes", async () => {
    const wrapper = mount(SymptomTag, { props: { symptom, locale: "en" as SupportedLocale } });
    expect(wrapper.text()).toBe("Insomnia");

    await wrapper.setProps({ locale: "de" as SupportedLocale });
    expect(wrapper.text()).toBe("Schlaflosigkeit");
  });

  it("re-resolves the label when the symptom prop changes", async () => {
    const wrapper = mount(SymptomTag, { props: { symptom, locale: "fr" as SupportedLocale } });
    expect(wrapper.text()).toBe("Insomnie");

    const nextSymptom: Symptom = {
      id: "headache",
      label: { en: "Headache", de: "Kopfschmerzen", fr: "Mal de tête" },
    };
    await wrapper.setProps({ symptom: nextSymptom });
    expect(wrapper.text()).toBe("Mal de tête");
  });
});
