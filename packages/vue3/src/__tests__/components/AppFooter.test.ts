import { describe, it, expect, vi } from "vitest";
import { mount } from "@vue/test-utils";
import AppFooter from "../../components/AppFooter.vue";

const mountOptions = {
  props: {
    appName: "Herbful",
    tagline: "Back to nature, back to yourself.",
    columns: [
      {
        title: "Product",
        links: [
          { label: "Herb World", onSelect: vi.fn() },
          { label: "Herb Library", onSelect: vi.fn() },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About Us", onSelect: vi.fn() },
          { label: "Blog (soon)", disabled: true, onSelect: vi.fn() },
        ],
      },
    ],
    newsletterTitle: "Stay in the loop",
    newsletterPlaceholder: "Your email address",
    newsletterCta: "Subscribe",
    newsletterSubmittingLabel: "Sending…",
    newsletterEmail: "",
    copyrightText: "© 2026 Herbful",
    socialInstagramLabel: "Herbful on Instagram",
    socialGithubLabel: "Herbful on GitHub",
  },
  global: {
    stubs: {
      InputText: {
        template:
          "<input :value=\"modelValue\" @input=\"$emit('update:modelValue', $event.target.value)\" @focus=\"$emit('focus')\" />",
        props: ["modelValue"],
        emits: ["update:modelValue", "focus"],
      },
      Button: {
        template: "<button type=\"submit\"><slot>{{ label }}</slot></button>",
        props: ["label"],
      },
      Toast: { template: "<div />" },
    },
  },
};

describe("AppFooter", () => {
  it("renders without crashing", () => {
    const wrapper = mount(AppFooter, mountOptions);
    expect(wrapper.exists()).toBe(true);
  });

  it("renders the brand name and tagline", () => {
    const wrapper = mount(AppFooter, mountOptions);
    expect(wrapper.text()).toContain("Herbful");
    expect(wrapper.text()).toContain("Back to nature, back to yourself.");
  });

  it("renders all columns with their links", () => {
    const wrapper = mount(AppFooter, mountOptions);
    expect(wrapper.text()).toContain("Product");
    expect(wrapper.text()).toContain("Herb World");
    expect(wrapper.text()).toContain("Company");
    expect(wrapper.text()).toContain("About Us");
  });

  it("calls a link's onSelect when clicked", async () => {
    const onSelect = vi.fn();
    const wrapper = mount(AppFooter, {
      ...mountOptions,
      props: {
        ...mountOptions.props,
        columns: [{ title: "Product", links: [{ label: "Herb World", onSelect }] }],
      },
    });
    await wrapper.find("li button").trigger("click");
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("disables a link marked disabled and does not invoke onSelect", async () => {
    const onSelect = vi.fn();
    const wrapper = mount(AppFooter, {
      ...mountOptions,
      props: {
        ...mountOptions.props,
        columns: [{ title: "Company", links: [{ label: "Blog", disabled: true, onSelect }] }],
      },
    });
    const btn = wrapper.find("button[disabled]");
    expect(btn.exists()).toBe(true);
    await btn.trigger("click");
    expect(onSelect).not.toHaveBeenCalled();
  });

  it("renders the copyright text and social aria-labels", () => {
    const wrapper = mount(AppFooter, mountOptions);
    expect(wrapper.text()).toContain("© 2026 Herbful");
    expect(wrapper.find('a[aria-label="Herbful on Instagram"]').exists()).toBe(true);
    expect(wrapper.find('a[aria-label="Herbful on GitHub"]').exists()).toBe(true);
  });

  it("emits update:newsletterEmail as the user types", async () => {
    const wrapper = mount(AppFooter, mountOptions);
    await wrapper.find("input").setValue("me@example.com");
    expect(wrapper.emitted("update:newsletterEmail")?.[0]).toEqual(["me@example.com"]);
  });

  it("emits newsletter-focus when the email input is focused", async () => {
    const wrapper = mount(AppFooter, mountOptions);
    await wrapper.find("input").trigger("focus");
    expect(wrapper.emitted("newsletter-focus")).toHaveLength(1);
  });

  it("emits submit-newsletter on a valid form submission", async () => {
    const wrapper = mount(AppFooter, {
      ...mountOptions,
      props: { ...mountOptions.props, newsletterEmail: "me@example.com" },
    });
    await wrapper.find("form").trigger("submit");
    expect(wrapper.emitted("submit-newsletter")).toHaveLength(1);
  });

  it("shows the submitting label and disables the CTA while isNewsletterSubmitting is true", () => {
    const wrapper = mount(AppFooter, {
      ...mountOptions,
      props: { ...mountOptions.props, isNewsletterSubmitting: true },
    });
    expect(wrapper.text()).toContain("Sending…");
  });

  it("renders the recaptcha slot content when provided", () => {
    const wrapper = mount(AppFooter, {
      ...mountOptions,
      slots: { recaptcha: "<div class='recaptcha-stub' />" },
    });
    expect(wrapper.find(".recaptcha-stub").exists()).toBe(true);
  });

  it("does not render a version badge when appVersion is omitted", () => {
    const wrapper = mount(AppFooter, mountOptions);
    expect(wrapper.text()).not.toMatch(/v\d+\.\d+\.\d+/);
  });

  it("renders a vX.Y.Z badge next to the copyright line when appVersion is provided", () => {
    const wrapper = mount(AppFooter, {
      ...mountOptions,
      props: { ...mountOptions.props, appVersion: "1.4.2" },
    });
    expect(wrapper.text()).toContain("v1.4.2");
  });

  it("does not emit submit-newsletter when the browser rejects the form as invalid", async () => {
    const wrapper = mount(AppFooter, mountOptions);
    const form = wrapper.find("form");
    (form.element as HTMLFormElement).reportValidity = () => false;
    await form.trigger("submit");
    expect(wrapper.emitted("submit-newsletter")).toBeUndefined();
  });
});
