import { describe, it, expect, vi, afterEach } from "vitest";
import { mount, type VueWrapper } from "@vue/test-utils";
import Menu from "../../components/Menu.vue";

type MenuApi = { toggle: (e?: Event) => void; show: (e?: Event) => void; hide: () => void };

const mounted: VueWrapper[] = [];
const menu = (props: Record<string, unknown>) => {
  const w = mount(Menu, { props, attachTo: document.body });
  mounted.push(w);
  return w as VueWrapper & { vm: MenuApi };
};

afterEach(() => {
  mounted.splice(0).forEach((w) => w.unmount());
  vi.restoreAllMocks();
});

const anchorEvent = (rect: Partial<DOMRect>) => {
  const el = document.createElement("button");
  el.getBoundingClientRect = () => ({ top: 0, left: 0, width: 0, height: 0, ...rect }) as DOMRect;
  return { currentTarget: el } as unknown as Event;
};

describe("Menu (inline)", () => {
  it("renders items as a list and runs their command on click", async () => {
    const command = vi.fn();
    const w = menu({ model: [{ label: "Profile", icon: "user", command }, { label: "Plain" }] });
    const items = w.findAll(".hf-menu li");
    expect(items.map((li) => li.text())).toEqual(["Profile", "Plain"]);
    expect(items[0].find(".hf-menu-item__icon").exists()).toBe(true);
    await items[0].trigger("click");
    await items[1].trigger("click");
    expect(command).toHaveBeenCalledOnce();
  });

  it("renders nothing for a missing model", () => {
    expect(menu({ model: undefined }).findAll("li")).toHaveLength(0);
  });
});

describe("Menu (popup)", () => {
  it("is closed until toggled, then shows items and separators", async () => {
    const w = menu({
      popup: true,
      model: [{ label: "A", icon: "heart" }, { separator: true }, { label: "B" }],
    });
    expect(w.find(".hf-menu-popup").exists()).toBe(false);
    w.vm.toggle();
    await w.vm.$nextTick();
    expect(w.findAll(".hf-menu-item").map((b) => b.text())).toEqual(["A", "B"]);
    expect(w.find(".hf-menu-separator").exists()).toBe(true);
    w.vm.toggle();
    await w.vm.$nextTick();
    expect(w.find(".hf-menu-popup").exists()).toBe(false);
  });

  it("positions itself below the anchor, clamped inside the viewport", async () => {
    vi.spyOn(window, "innerWidth", "get").mockReturnValue(400);
    const w = menu({ popup: true, model: [{ label: "A" }] });
    w.vm.toggle(anchorEvent({ top: 10, height: 30, left: 900 }));
    await w.vm.$nextTick();
    const style = (w.find(".hf-menu-popup").element as HTMLElement).style;
    expect(style.top).toBe("48px");
    expect(style.left).toBe(`${400 - 220 - 8}px`);
  });

  it("never positions closer than 8px to the top-left edge", async () => {
    const w = menu({ popup: true, model: [{ label: "A" }] });
    w.vm.show(anchorEvent({ top: -100, left: -50 }));
    await w.vm.$nextTick();
    const style = (w.find(".hf-menu-popup").element as HTMLElement).style;
    expect([style.top, style.left]).toEqual(["8px", "8px"]);
  });

  it("show() without an anchor event or target still opens; hide() closes", async () => {
    const w = menu({ popup: true, model: [{ label: "A" }] });
    w.vm.show({ currentTarget: null } as unknown as Event);
    w.vm.show();
    await w.vm.$nextTick();
    expect(w.find(".hf-menu-popup").exists()).toBe(true);
    w.vm.hide();
    await w.vm.$nextTick();
    expect(w.find(".hf-menu-popup").exists()).toBe(false);
  });

  it("toggle() tolerates an event without a target", async () => {
    const w = menu({ popup: true, model: [{ label: "A" }] });
    w.vm.toggle({ currentTarget: null } as unknown as Event);
    await w.vm.$nextTick();
    expect(w.find(".hf-menu-popup").exists()).toBe(true);
  });

  it("closes and runs the command when an item is chosen", async () => {
    const command = vi.fn();
    const w = menu({ popup: true, model: [{ label: "Sign out", command }, { label: "No-op" }] });
    w.vm.show();
    await w.vm.$nextTick();
    await w.findAll(".hf-menu-item")[0].trigger("click");
    expect(command).toHaveBeenCalledOnce();
    expect(w.find(".hf-menu-popup").exists()).toBe(false);

    w.vm.show();
    await w.vm.$nextTick();
    await w.findAll(".hf-menu-item")[1].trigger("click");
    expect(w.find(".hf-menu-popup").exists()).toBe(false);
  });

  it("closes on outside clicks but not on clicks inside it or on its trigger", async () => {
    const trigger = document.createElement("button");
    trigger.setAttribute("data-hf-menu-trigger", "");
    document.body.appendChild(trigger);
    const w = menu({ popup: true, model: [{ label: "A" }] });
    w.vm.show();
    await w.vm.$nextTick();

    trigger.click();
    (w.find(".hf-menu-popup").element as HTMLElement).click();
    await w.vm.$nextTick();
    expect(w.find(".hf-menu-popup").exists()).toBe(true);

    document.body.click();
    await w.vm.$nextTick();
    expect(w.find(".hf-menu-popup").exists()).toBe(false);
    trigger.remove();
  });

  it("separator items are inert even if activated programmatically", async () => {
    const w = menu({ popup: true, model: [{ separator: true, command: vi.fn() }] });
    w.vm.show();
    await w.vm.$nextTick();
    expect(w.findAll(".hf-menu-item")).toHaveLength(0);
  });

  it("stops listening for window clicks after unmount", () => {
    const remove = vi.spyOn(window, "removeEventListener");
    menu({ popup: true }).unmount();
    mounted.pop();
    expect(remove).toHaveBeenCalledWith("click", expect.any(Function));
  });
});
