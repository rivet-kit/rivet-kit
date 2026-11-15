import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import AppNavbar from "../../components/AppNavbar.vue";

// Button/Select are stubbed with lightweight native-element replacements to
// keep these tests focused on AppNavbar's own markup/logic. `emits` is declared
// explicitly on each stub so Vue treats the `@click`/`@update:model-value`
// listener purely as a component emit dispatch — without it, an undeclared
// listener is *also* auto-applied to the stub's root element via attrs
// fallthrough, firing the handler twice per interaction (harmless for a
// plain emit, but silently cancels out a boolean toggle).
const mountOptions = {
  props: {
    homeTo: "/en/",
    links: [
      { label: "World", to: "/en/world", active: true },
      { label: "Library", to: "/en/library" },
      { label: "About", href: "https://rivet-kit.org/en/about" },
    ],
    locale: "en",
    localeOptions: [
      { label: "EN", value: "en" },
      { label: "DE", value: "de" },
      { label: "FR", value: "fr" },
    ],
    localeAriaLabel: "Language",
    themeIcon: "moon",
    themeLabel: "Dark",
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu",
  },
  global: {
    stubs: {
      RouterLink: { template: "<a><slot /></a>" },
      Button: {
        template: "<button @click=\"$emit('click', $event)\"><slot>{{ label }}</slot></button>",
        props: ["label", "icon"],
        emits: ["click"],
      },
      Select: {
        template:
          '<select :value="modelValue" @change="$emit(\'update:modelValue\', $event.target.value)"><option v-for="opt in options" :key="opt.value" :value="opt.value">{{ opt.label }}</option></select>',
        props: ["modelValue", "options", "optionLabel", "optionValue"],
        emits: ["update:modelValue"],
      },
    },
  },
};

describe("AppNavbar", () => {
  it("renders without crashing", () => {
    const wrapper = mount(AppNavbar, mountOptions);
    expect(wrapper.exists()).toBe(true);
  });

  it("renders the default logo slot content with the brand name", () => {
    const wrapper = mount(AppNavbar, mountOptions);
    expect(wrapper.text()).toContain("Rivet");
  });

  it("renders a caller-supplied logo slot instead of the default", () => {
    const wrapper = mount(AppNavbar, {
      ...mountOptions,
      slots: { logo: "<span class='custom-logo'>Custom</span>" },
    });
    expect(wrapper.find(".custom-logo").exists()).toBe(true);
    expect(wrapper.text()).not.toContain("Rivet");
  });

  it("renders internal links as RouterLink and external links as <a>", () => {
    const wrapper = mount(AppNavbar, mountOptions);
    expect(wrapper.text()).toContain("World");
    expect(wrapper.text()).toContain("Library");
    expect(wrapper.text()).toContain("About");
    const externalAnchor = wrapper.find('a[href="https://rivet-kit.org/en/about"]');
    expect(externalAnchor.exists()).toBe(true);
  });

  it("marks the active link", () => {
    const wrapper = mount(AppNavbar, mountOptions);
    const active = wrapper.find(".hf-navbar__link--active");
    expect(active.exists()).toBe(true);
    expect(active.text()).toContain("World");
  });

  it("renders the desktop actions slot", () => {
    const wrapper = mount(AppNavbar, {
      ...mountOptions,
      slots: { actions: "<button class='login-btn'>Login</button>" },
    });
    expect(wrapper.find(".login-btn").exists()).toBe(true);
  });

  it("emits toggle-theme when the theme button is clicked", async () => {
    const wrapper = mount(AppNavbar, mountOptions);
    const themeButton = wrapper.find('button[aria-label="Dark"]');
    await themeButton.trigger("click");
    expect(wrapper.emitted("toggle-theme")).toHaveLength(1);
  });

  it("emits update:locale when the locale select changes", async () => {
    const wrapper = mount(AppNavbar, mountOptions);
    const select = wrapper.find("select");
    await select.setValue("de");
    expect(wrapper.emitted("update:locale")?.[0]).toEqual(["de"]);
  });

  it("opens the mobile drawer and renders drawer-actions when the hamburger is clicked", async () => {
    const wrapper = mount(AppNavbar, {
      ...mountOptions,
      slots: { "drawer-actions": "<button class='drawer-login'>Login</button>" },
      attachTo: document.body,
    });
    expect(document.body.querySelector(".drawer-login")).toBeNull();

    const hamburger = wrapper.find('button[aria-label="Open menu"]');
    await hamburger.trigger("click");
    await wrapper.vm.$nextTick();

    expect(document.body.querySelector(".drawer-login")).not.toBeNull();
    wrapper.unmount();
  });

  it("renders the leading slot before the logo", () => {
    const wrapper = mount(AppNavbar, {
      ...mountOptions,
      slots: { leading: "<button class='back-btn'>Back</button>" },
    });
    expect(wrapper.find(".back-btn").exists()).toBe(true);
  });

  it("keeps the locale select and theme button visible by default (compactMobile off)", () => {
    const wrapper = mount(AppNavbar, mountOptions);
    expect(wrapper.find("select").classes()).not.toContain("hidden");
    const themeButton = wrapper.find('button[aria-label="Dark"]');
    expect(themeButton.classes()).not.toContain("hf-navbar__theme-btn--compact");
  });

  it("hides the locale select and theme button below md when compactMobile is set", () => {
    const wrapper = mount(AppNavbar, {
      ...mountOptions,
      props: { ...mountOptions.props, compactMobile: true },
    });
    expect(wrapper.find(".hf-navbar__locale-select").classes()).toContain(
      "hf-navbar__locale-select--compact",
    );
    const themeButton = wrapper.find('button[aria-label="Dark"]');
    expect(themeButton.classes()).toContain("hf-navbar__theme-btn--compact");
  });

  it("closes the mobile drawer when a nav link inside it is clicked", async () => {
    const wrapper = mount(AppNavbar, { ...mountOptions, attachTo: document.body });
    const hamburger = wrapper.find('button[aria-label="Open menu"]');
    await hamburger.trigger("click");
    await wrapper.vm.$nextTick();

    const drawerLink = document.body.querySelector<HTMLAnchorElement>(
      '.hf-navbar__drawer a[to="/en/world"]',
    );
    expect(drawerLink).toBeTruthy();
    await drawerLink?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await wrapper.vm.$nextTick();

    expect(document.body.querySelector(".hf-navbar__drawer")).toBeNull();
    wrapper.unmount();
  });

  describe("mobile drawer controls", () => {
    const openDrawer = async () => {
      const wrapper = mount(AppNavbar, { ...mountOptions, attachTo: document.body });
      await wrapper.find('button[aria-label="Open menu"]').trigger("click");
      await wrapper.vm.$nextTick();
      return wrapper;
    };
    const drawer = () => document.body.querySelector(".hf-navbar__drawer");

    it("closes on Escape but ignores other keys", async () => {
      const wrapper = await openDrawer();
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
      await wrapper.vm.$nextTick();
      expect(drawer()).not.toBeNull();
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      await wrapper.vm.$nextTick();
      expect(drawer()).toBeNull();
      wrapper.unmount();
    });

    it("ignores Escape while the drawer is closed", async () => {
      const wrapper = mount(AppNavbar, { ...mountOptions, attachTo: document.body });
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      await wrapper.vm.$nextTick();
      expect(drawer()).toBeNull();
      wrapper.unmount();
    });

    it("emits the chosen locale from the drawer select and closes the drawer", async () => {
      const wrapper = await openDrawer();
      const select = drawer()?.querySelector("select") as HTMLSelectElement;
      select.value = "fr";
      select.dispatchEvent(new Event("change"));
      await wrapper.vm.$nextTick();
      expect(wrapper.emitted("update:locale")).toEqual([["fr"]]);
      expect(drawer()).toBeNull();
      wrapper.unmount();
    });

    it("emits toggle-theme from the drawer's theme button", async () => {
      const wrapper = await openDrawer();
      const themeButton = [...(drawer()?.querySelectorAll("button") ?? [])].find((b) =>
        b.textContent?.includes("Dark"),
      );
      themeButton?.click();
      expect(wrapper.emitted("toggle-theme")).toHaveLength(1);
      wrapper.unmount();
    });
  });
});
