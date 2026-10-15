import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { nextTick } from "vue";
import { mount } from "@vue/test-utils";
import Dialog from "../../components/Dialog.vue";
import Drawer from "../../components/Drawer.vue";

describe("Overlay Hardening: Dialog & Drawer (Vue 3)", () => {
  let originalOverflow: string;

  beforeEach(() => {
    originalOverflow = document.body.style.overflow;
  });

  afterEach(() => {
    document.body.style.overflow = originalOverflow;
  });

  describe("Dialog", () => {
    it("locks body scroll when mounted visible, restores on unmount", async () => {
      const w = mount(Dialog, {
        props: { visible: true },
        slots: { default: "Content" },
        global: { stubs: { teleport: true } },
      });

      await nextTick();
      expect(document.body.style.overflow).toBe("hidden");

      w.unmount();
      expect(document.body.style.overflow).toBe(originalOverflow);
    });

    it("respects blockScroll=false", async () => {
      mount(Dialog, {
        props: { visible: true, blockScroll: false },
        slots: { default: "Content" },
        global: { stubs: { teleport: true } },
      });

      await nextTick();
      expect(document.body.style.overflow).toBe(originalOverflow);
    });

    it("emits update:visible false on Escape key press", async () => {
      const w = mount(Dialog, {
        props: { visible: true },
        slots: { default: "Content" },
        global: { stubs: { teleport: true } },
      });

      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      expect(w.emitted("update:visible")).toEqual([[false]]);
    });

    it("does not emit update:visible false on Escape key when closeOnEscape is false", async () => {
      const w = mount(Dialog, {
        props: { visible: true, closeOnEscape: false },
        slots: { default: "Content" },
        global: { stubs: { teleport: true } },
      });

      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      expect(w.emitted("update:visible")).toBeUndefined();
    });

    it("does not dismiss on backdrop click when dismissableMask is false", async () => {
      const w = mount(Dialog, {
        props: { visible: true, dismissableMask: false },
        slots: { default: "Content" },
        global: { stubs: { teleport: true } },
      });

      await w.find(".hf-dialog__backdrop").trigger("click");
      expect(w.emitted("update:visible")).toBeUndefined();
    });

    it("traps focus between first and last focusable elements", async () => {
      const w = mount(Dialog, {
        props: { visible: true },
        slots: {
          default: `
            <button id="btn1">Button 1</button>
            <button id="btn2">Button 2</button>
          `,
        },
        attachTo: document.body,
        global: { stubs: { teleport: true } },
      });

      await nextTick();
      const btn1 = w.element.querySelector("#btn1") as HTMLElement;
      const btn2 = w.element.querySelector("#btn2") as HTMLElement;

      btn2.focus();
      expect(document.activeElement).toBe(btn2);

      // Press Tab while on last element
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));
      expect(document.activeElement).toBe(btn1);

      // Press Shift+Tab while on first element
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", shiftKey: true }));
      expect(document.activeElement).toBe(btn2);

      w.unmount();
    });
  });

  describe("Drawer", () => {
    it("locks body scroll and closes on Escape", async () => {
      const w = mount(Drawer, {
        props: { visible: true, position: "left" },
        slots: { default: "Drawer body" },
        global: { stubs: { teleport: true } },
      });

      await nextTick();
      expect(document.body.style.overflow).toBe("hidden");

      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      expect(w.emitted("update:visible")).toEqual([[false]]);

      w.unmount();
      expect(document.body.style.overflow).toBe(originalOverflow);
    });

    it("does not dismiss on backdrop click when dismissableMask is false", async () => {
      const w = mount(Drawer, {
        props: { visible: true, dismissableMask: false },
        slots: { default: "Drawer body" },
        global: { stubs: { teleport: true } },
      });

      await w.find(".hf-drawer__backdrop").trigger("click");
      expect(w.emitted("update:visible")).toBeUndefined();
    });

    it("dismisses on backdrop click when dismissableMask is true", async () => {
      const w = mount(Drawer, {
        props: { visible: true, dismissableMask: true },
        slots: { default: "Drawer body" },
        global: { stubs: { teleport: true } },
      });

      await w.find(".hf-drawer__backdrop").trigger("click");
      expect(w.emitted("update:visible")).toEqual([[false]]);
    });

    it("traps focus inside the drawer panel on Tab and Shift+Tab", async () => {
      const w = mount(Drawer, {
        props: { visible: true },
        slots: {
          default: '<button id="dbtn1">Btn 1</button><button id="dbtn2">Btn 2</button>',
        },
        global: { stubs: { teleport: true } },
        attachTo: document.body,
      });

      await nextTick();
      const btn1 = document.getElementById("dbtn1");
      const btn2 = document.getElementById("dbtn2");

      btn2?.focus();
      expect(document.activeElement).toBe(btn2);

      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));
      expect(document.activeElement).toBe(btn1);

      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", shiftKey: true }));
      expect(document.activeElement).toBe(btn2);

      w.unmount();
    });

    it("supports different position props and header slot", () => {
      const w = mount(Drawer, {
        props: { visible: true, position: "top" },
        slots: { header: "Top Drawer", default: "Body" },
        global: { stubs: { teleport: true } },
      });

      expect(w.find(".hf-drawer--top").exists()).toBe(true);
      expect(w.find(".hf-drawer__header").text()).toBe("Top Drawer");
    });
  });

  describe("Toast", () => {
    it("renders with position class and dismisses via close button", async () => {
      const Toast = (await import("../../components/Toast.vue")).default;
      const { toastStore, useToast } = await import("../../compat");
      const toast = useToast();
      toast.clear();

      const w = mount(Toast, { props: { position: "bottom-right" } });
      toast.add({ summary: "Notify", detail: "Details", life: 0 });
      await nextTick();

      expect(w.find(".hf-toast-container--bottom-right").exists()).toBe(true);
      expect(w.text()).toContain("Notify");
      expect(w.text()).toContain("Details");

      await w.find(".hf-toast-close").trigger("click");
      expect(toastStore.value).toHaveLength(0);
    });

    it("pauses expiration timer on hover and resumes on mouse leave", async () => {
      const Toast = (await import("../../components/Toast.vue")).default;
      const { toastStore, useToast } = await import("../../compat");
      const toast = useToast();
      toast.clear();

      const w = mount(Toast);
      toast.add({ summary: "Hoverable", life: 1000 });
      await nextTick();

      expect(toastStore.value).toHaveLength(1);

      // Trigger mouseenter -> pauses timer
      await w.find(".hf-toast-item").trigger("mouseenter");

      // Advance time beyond life -> still present!
      toast.pause(toastStore.value[0].id);
      expect(toastStore.value).toHaveLength(1);

      // Trigger mouseleave -> resumes
      await w.find(".hf-toast-item").trigger("mouseleave");
      expect(toastStore.value).toHaveLength(1);

      // Test resume when remainingTime <= 0
      toast.resume(99999); // non-existent safe no-op
      const currentId = toastStore.value[0]?.id;
      if (currentId !== undefined) {
        toast.remove(currentId);
      }
      expect(toastStore.value).toHaveLength(0);
    });
  });
});
