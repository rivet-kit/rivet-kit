import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import NavbarMobileMenu from "../../components/navbar/NavbarMobileMenu.vue";

const defaultProps = {
  visible: true,
  brandName: "Rivet Brand",
  links: [
    { label: "Home", href: "/home" },
    { label: "App", to: "/app" },
  ],
  locale: "en",
  localeOptions: [
    { label: "EN", value: "en" },
    { label: "DE", value: "de" },
  ],
  localeAriaLabel: "Select Language",
  themeIcon: "moon",
  themeLabel: "Dark Mode",
  menuCloseLabel: "Close Menu",
};

describe("NavbarMobileMenu", () => {
  it("renders when visible is true and displays brand and links", () => {
    const wrapper = mount(NavbarMobileMenu, {
      props: defaultProps,
      global: {
        stubs: {
          teleport: true,
          RouterLink: { template: "<a><slot /></a>" },
        },
      },
    });

    expect(wrapper.text()).toContain("Rivet Brand");
    expect(wrapper.text()).toContain("Home");
    expect(wrapper.text()).toContain("App");
    expect(wrapper.text()).toContain("Dark Mode");
  });

  it("emits close on escape keydown", async () => {
    const wrapper = mount(NavbarMobileMenu, {
      props: defaultProps,
      global: {
        stubs: {
          teleport: true,
          RouterLink: { template: "<a><slot /></a>" },
        },
      },
    });

    const root = wrapper.find(".hf-navbar__drawer");
    await root.trigger("keydown.escape");
    expect(wrapper.emitted("close")).toHaveLength(1);
  });

  it("emits close on scrim click and close button click", async () => {
    const wrapper = mount(NavbarMobileMenu, {
      props: defaultProps,
      global: {
        stubs: {
          teleport: true,
          RouterLink: { template: "<a><slot /></a>" },
        },
      },
    });

    // Scrim is the first overlay child with backdrop
    const scrim = wrapper.find(".hf-navbar__drawer-backdrop");
    await scrim.trigger("click");
    expect(wrapper.emitted("close")).toHaveLength(1);

    // Close button
    const closeBtn = wrapper.find('button[aria-label="Close Menu"]');
    await closeBtn.trigger("click");
    expect(wrapper.emitted("close")).toHaveLength(2);
  });

  it("emits toggle-theme when theme toggle button clicked", async () => {
    const wrapper = mount(NavbarMobileMenu, {
      props: defaultProps,
      global: {
        stubs: {
          teleport: true,
          RouterLink: { template: "<a><slot /></a>" },
        },
      },
    });

    const themeBtn = wrapper.findAll("button").find((b) => b.text().includes("Dark Mode"));
    expect(themeBtn).toBeDefined();
    await themeBtn?.trigger("click");
    expect(wrapper.emitted("toggle-theme")).toHaveLength(1);
  });

  it("emits close when a link is clicked", async () => {
    const wrapper = mount(NavbarMobileMenu, {
      props: defaultProps,
      global: {
        stubs: {
          teleport: true,
          RouterLink: {
            template: "<a @click=\"$emit('click')\"><slot /></a>",
          },
        },
      },
    });

    const links = wrapper.findAll("a");
    await links[0].trigger("click");
    expect(wrapper.emitted("close")).toHaveLength(1);
  });

  it("renders drawer-actions slot and allows calling close slot prop", async () => {
    const wrapper = mount(NavbarMobileMenu, {
      props: defaultProps,
      slots: {
        "drawer-actions": `
          <template #drawer-actions="{ close }">
            <button id="custom-action" @click="close">Custom Action</button>
          </template>
        `,
      },
      global: {
        stubs: {
          teleport: true,
          RouterLink: { template: "<a><slot /></a>" },
        },
      },
    });

    const customBtn = wrapper.find("#custom-action");
    expect(customBtn.exists()).toBe(true);
    await customBtn.trigger("click");
    expect(wrapper.emitted("close")).toHaveLength(1);
  });

  it("does not render when visible is false", () => {
    const wrapper = mount(NavbarMobileMenu, {
      props: { ...defaultProps, visible: false },
      global: {
        stubs: {
          teleport: true,
          RouterLink: { template: "<a><slot /></a>" },
        },
      },
    });

    expect(wrapper.find(".hf-navbar__drawer").exists()).toBe(false);
  });
});
