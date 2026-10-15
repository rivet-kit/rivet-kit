import { describe, it, expect, vi, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import Avatar from "../../components/Avatar.vue";
import Tag from "../../components/Tag.vue";
import Message from "../../components/Message.vue";
import Card from "../../components/Card.vue";
import Dialog from "../../components/Dialog.vue";
import Drawer from "../../components/Drawer.vue";
import Toast from "../../components/Toast.vue";
import Button from "../../components/Button.vue";
import { installRivetKit, toastStore, useToast } from "../../compat";

describe("Avatar", () => {
  it("shows the first two letters of the label, upper-cased", () => {
    expect(mount(Avatar, { props: { label: "sage" } }).text()).toBe("SA");
  });

  it("falls back to HF without a label", () => {
    expect(mount(Avatar).text()).toBe("HF");
  });
});

describe("Tag", () => {
  it("renders the value with its severity class", () => {
    const w = mount(Tag, { props: { value: "active", severity: "success" } });
    expect(w.text()).toBe("active");
    expect(w.classes()).toContain("hf-tag--success");
  });

  it("defaults to an empty info tag", () => {
    const w = mount(Tag);
    expect(w.text()).toBe("");
    expect(w.classes()).toContain("hf-tag--info");
  });
});

describe("Message", () => {
  it("renders text with the severity class, defaulting to info", () => {
    expect(mount(Message, { props: { text: "saved", severity: "error" } }).classes()).toContain(
      "hf-message--error",
    );
    const info = mount(Message, { props: { text: "hi" } });
    expect(info.text()).toBe("hi");
    expect(info.classes()).toContain("hf-message--info");
  });

  it("prefers slot content over the text prop", () => {
    expect(mount(Message, { props: { text: "prop" }, slots: { default: "slot" } }).text()).toBe(
      "slot",
    );
  });
});

describe("Card", () => {
  it("renders the title block only when a title slot is given", () => {
    expect(mount(Card).find(".hf-card__title").exists()).toBe(false);
    const w = mount(Card, { slots: { title: "T", content: "C", default: "D" } });
    expect(w.find(".hf-card__title").text()).toBe("T");
    expect(w.find(".hf-card__content").text()).toBe("CD");
  });

  it("renders header, title, subtitle, and footer from props when slots are not provided", () => {
    const w = mount(Card, {
      props: {
        header: "Card Header Prop",
        title: "Card Title Prop",
        subtitle: "Card Subtitle Prop",
        footer: "Card Footer Prop",
      },
    });
    expect(w.find(".hf-card__header").text()).toBe("Card Header Prop");
    expect(w.find(".hf-card__title").text()).toBe("Card Title Prop");
    expect(w.find(".hf-card__subtitle").text()).toBe("Card Subtitle Prop");
    expect(w.find(".hf-card__footer").text()).toBe("Card Footer Prop");
  });
});

describe.each([
  ["Dialog", Dialog, ".hf-dialog__backdrop"],
  ["Drawer", Drawer, ".hf-drawer__backdrop"],
])("%s", (_name, component, backdrop) => {
  it("renders nothing while hidden", () => {
    expect(
      mount(component, { global: { stubs: { teleport: true } } })
        .find('[role="dialog"]')
        .exists(),
    ).toBe(false);
  });

  it("renders content when visible and closes on backdrop click", async () => {
    const w = mount(component, {
      props: { visible: true },
      slots: { default: "body" },
      global: { stubs: { teleport: true } },
    });
    expect(w.find('[role="dialog"]').attributes("aria-modal")).toBe("true");
    expect(w.text()).toContain("body");
    await w.find(backdrop).trigger("click");
    expect(w.emitted("update:visible")).toEqual([[false]]);
  });
});

describe("Dialog slots", () => {
  it("renders the header prop and footer slot only when given", () => {
    const bare = mount(Dialog, {
      props: { visible: true },
      global: { stubs: { teleport: true } },
    });
    expect(bare.find(".hf-dialog__header").exists()).toBe(false);
    expect(bare.find(".hf-dialog__footer").exists()).toBe(false);

    const full = mount(Dialog, {
      props: { visible: true, header: "Title" },
      slots: { footer: "OK" },
      global: { stubs: { teleport: true } },
    });
    expect(full.find(".hf-dialog__header").text()).toBe("Title");
    expect(full.find(".hf-dialog__footer").text()).toBe("OK");
  });
});

describe("Drawer layout", () => {
  it("defaults to the bottom edge and renders a header slot when given", () => {
    const w = mount(Drawer, {
      props: { visible: true },
      global: { stubs: { teleport: true } },
    });
    expect(w.find(".hf-drawer").classes()).toContain("hf-drawer--bottom");
    expect(w.find(".hf-drawer__header").exists()).toBe(false);

    const left = mount(Drawer, {
      props: { visible: true, position: "left" },
      slots: { header: "H" },
      global: { stubs: { teleport: true } },
    });
    expect(left.find(".hf-drawer").classes()).toContain("hf-drawer--left");
    expect(left.find(".hf-drawer__header").text()).toBe("H");
  });
});

describe("Button", () => {
  it("defaults to a primary, medium, enabled button", () => {
    const btn = mount(Button, { props: { label: "Go" } }).find("button");
    expect(btn.attributes("type")).toBe("button");
    expect(btn.classes()).toEqual(expect.arrayContaining(["hf-btn--primary", "hf-btn--md"]));
    expect(btn.text()).toBe("Go");
  });

  it("honours a PrimeVue-style severity when no variant is set", () => {
    expect(mount(Button, { props: { severity: "secondary" } }).classes()).toContain(
      "hf-btn--secondary",
    );
  });

  it("lets an explicit variant win over severity", () => {
    const btn = mount(Button, { props: { variant: "danger", severity: "secondary" } });
    expect(btn.classes()).toContain("hf-btn--danger");
    expect(btn.classes()).not.toContain("hf-btn--secondary");
  });

  it.each([
    ["small", "hf-btn--sm"],
    ["large", "hf-btn--lg"],
    ["XL", "hf-btn--xl"],
  ] as const)("normalises size %s", (size, cls) => {
    expect(mount(Button, { props: { size: size as "small" } }).classes()).toContain(cls);
  });

  it("applies rounded and text modifiers", () => {
    expect(mount(Button, { props: { rounded: true, text: true } }).classes()).toEqual(
      expect.arrayContaining(["hf-btn--rounded", "hf-btn--text"]),
    );
  });

  it("emits click when enabled", async () => {
    const w = mount(Button);
    await w.trigger("click");
    expect(w.emitted("click")).toHaveLength(1);
  });

  it.each([{ disabled: true }, { loading: true }])("swallows clicks when %o", async (props) => {
    const w = mount(Button, { props });
    expect(w.element.disabled).toBe(true);
    // A disabled <button> never dispatches click in a browser; call the
    // handler path directly to prove the component guards it as well.
    w.element.disabled = false;
    await w.trigger("click");
    expect(w.emitted("click")).toBeUndefined();
  });

  it("marks itself busy and shows a spinner while loading", () => {
    const w = mount(Button, { props: { loading: true } });
    expect(w.attributes("aria-busy")).toBe("true");
    expect(w.find(".hf-btn__spinner").exists()).toBe(true);
  });

  it("renders slot content as the label", () => {
    expect(
      mount(Button, { slots: { default: "Slot label" } })
        .find(".hf-btn__label")
        .text(),
    ).toBe("Slot label");
  });

  it("omits the label element when there is neither label nor slot", () => {
    expect(mount(Button).find(".hf-btn__label").exists()).toBe(false);
  });

  // The last whitespace-separated token is the icon name, so a class-list
  // style value like "icon heart" resolves to "heart".
  it.each([
    ["icon heart", "heart"],
    [" heart ", "heart"],
    ["heart", "heart"],
    ["  ", undefined],
    ["9lives", "9lives"],
  ])("resolves icon %j to %j", (icon, name) => {
    const w = mount(Button, { props: { icon } });
    const iconEl = w.find(".hf-btn__icon");
    if (name === undefined) {
      expect(iconEl.exists()).toBe(false);
    } else {
      expect(w.findComponent({ name: "HfIcon" }).props("name")).toBe(name);
    }
  });

  it("renders no icon for an empty icon prop", () => {
    expect(
      mount(Button, { props: { icon: "" } })
        .find(".hf-btn__icon")
        .exists(),
    ).toBe(false);
  });
});

describe("toast store, useToast and Toast", () => {
  afterEach(() => {
    toastStore.value = [];
    vi.useRealTimers();
  });

  it("adds a message with defaults and removes it after its life", () => {
    vi.useFakeTimers();
    const toast = useToast();
    toast.add({ detail: "Saved" });
    expect(toastStore.value).toEqual([
      expect.objectContaining({ severity: "info", summary: "", detail: "Saved", life: 3000 }),
    ]);
    vi.advanceTimersByTime(3000);
    expect(toastStore.value).toEqual([]);
  });

  it("keeps a message with life 0 until cleared", () => {
    vi.useFakeTimers();
    const toast = useToast();
    toast.add({ summary: "Sticky", life: 0, severity: "warn" });
    vi.advanceTimersByTime(60_000);
    expect(toastStore.value).toHaveLength(1);
    toast.clear();
    expect(toastStore.value).toEqual([]);
  });

  it("renders queued messages with severity, summary and detail", async () => {
    const w = mount(Toast);
    useToast().add({ severity: "error", summary: "Oops", detail: "Try again", life: 0 });
    useToast().add({ severity: "success", life: 0 });
    await nextTick();
    const toasts = w.findAll(".hf-toast");
    expect(toasts).toHaveLength(2);
    expect(toasts[0].classes()).toContain("hf-toast--error");
    expect(toasts[0].find("strong").text()).toBe("Oops");
    expect(toasts[0].text()).toContain("Try again");
    expect(toasts[1].find("strong").exists()).toBe(false);
  });

  it("installRivetKit registers every compat primitive and provides the toast API", () => {
    const components: string[] = [];
    let provided: unknown;
    const app = {
      component(name: string) {
        components.push(name);
        return app;
      },
      provide(_key: unknown, value: unknown) {
        provided = value;
        return app;
      },
    };

    expect(installRivetKit(app)).toBe(app);
    expect(components).toHaveLength(50);
    expect(components).toEqual(
      expect.arrayContaining(["Button", "DataTable", "Paginator", "Accordion", "Toast"]),
    );
    expect(provided).toEqual(
      expect.objectContaining({ add: expect.any(Function), clear: expect.any(Function) }),
    );
  });

  it("useToast() returns the app-provided API inside a component", () => {
    let toastKey: symbol | undefined;
    const fakeApp = {
      component: () => fakeApp,
      provide(key: unknown) {
        toastKey = key as symbol;
        return fakeApp;
      },
    };
    installRivetKit(fakeApp);

    const api = { add: vi.fn(), clear: vi.fn() };
    let resolved: unknown;
    const Probe = defineComponent({
      setup() {
        resolved = useToast();
        return () => h("div");
      },
    });
    mount(Probe, { global: { provide: { [toastKey as symbol]: api } } });

    expect(resolved).toBe(api);
  });
});
