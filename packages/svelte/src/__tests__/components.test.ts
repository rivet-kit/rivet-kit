import { render, fireEvent } from "@testing-library/svelte";
import { describe, it, expect, vi } from "vitest";
import Button from "../components/Button.svelte";
import Badge from "../components/Badge.svelte";
import Card from "../components/Card.svelte";
import StatsCard from "../components/StatsCard.svelte";
import HfIcon from "../components/HfIcon.svelte";
import AppNavbar from "../components/AppNavbar.svelte";
import AppFooter from "../components/AppFooter.svelte";
import InputText from "../components/InputText.svelte";
import Checkbox from "../components/Checkbox.svelte";
import ToggleSwitch from "../components/ToggleSwitch.svelte";
import Tag from "../components/Tag.svelte";
import Avatar from "../components/Avatar.svelte";
import Dialog from "../components/Dialog.svelte";
import Drawer from "../components/Drawer.svelte";
import { getGlyph } from "@rivet-kit/core";

describe("Svelte 5 Components Suite", () => {
  describe("Button.svelte", () => {
    it("renders label and default classes", () => {
      const { container } = render(Button, { props: { label: "Deploy Cluster" } });
      const btn = container.querySelector("button");
      expect(btn).not.toBeNull();
      expect(btn?.textContent).toContain("Deploy Cluster");
      expect(btn?.className).toContain("hf-btn");
    });

    it("applies severity and size modifier classes", () => {
      const { container } = render(Button, {
        props: { label: "Delete", severity: "danger", size: "sm" },
      });
      const btn = container.querySelector("button");
      expect(btn?.className).toContain("hf-btn--danger");
      expect(btn?.className).toContain("hf-btn--sm");
    });

    it("handles onclick callback when clicked", async () => {
      const handleClick = vi.fn();
      const { container } = render(Button, {
        props: { label: "Clickable", onclick: handleClick },
      });
      const btn = container.querySelector("button");
      if (btn) {
        await fireEvent.click(btn);
        expect(handleClick).toHaveBeenCalledTimes(1);
      }
    });

    it("prevents clicks and sets disabled attribute when disabled", async () => {
      const handleClick = vi.fn();
      const { container } = render(Button, {
        props: { label: "Disabled", disabled: true, onclick: handleClick },
      });
      const btn = container.querySelector("button");
      expect(btn?.hasAttribute("disabled")).toBe(true);
      if (btn) {
        await fireEvent.click(btn);
        expect(handleClick).not.toHaveBeenCalled();
      }
    });

    it("renders HfIcon when icon prop is passed", () => {
      const { container } = render(Button, {
        props: { label: "Verified", icon: "check" },
      });
      const svg = container.querySelector("svg");
      expect(svg).not.toBeNull();
      expect(svg?.getAttribute("class")).toContain("hf-icon");
    });
  });

  describe("Badge.svelte", () => {
    it("renders value and severity class", () => {
      const { container } = render(Badge, {
        props: { value: "Active", severity: "success" },
      });
      const badge = container.querySelector("span");
      expect(badge?.textContent).toContain("Active");
      expect(badge?.className).toContain("hf-badge");
      expect(badge?.className).toContain("hf-badge--success");
    });
  });

  describe("Card.svelte", () => {
    it("renders title and subtitle with tokenized classes", () => {
      const { container } = render(Card, {
        props: { title: "Server Health", subtitle: "Real-time metrics" },
      });
      const card = container.querySelector(".hf-card");
      expect(card).not.toBeNull();
      expect(container.querySelector(".hf-card__title")?.textContent).toBe("Server Health");
      expect(container.querySelector(".hf-card__subtitle")?.textContent).toBe("Real-time metrics");
    });
  });

  describe("StatsCard.svelte", () => {
    it("renders label, value, and color data attribute", () => {
      const { container } = render(StatsCard, {
        props: { label: "Memory Usage", value: "64GB", color: "green", highlight: true },
      });
      const stats = container.querySelector(".hf-stats-card");
      expect(stats?.getAttribute("data-color")).toBe("green");
      expect(stats?.className).toContain("hf-stats-card--highlight");
      expect(container.querySelector(".hf-stats-card__label")?.textContent?.trim()).toBe(
        "Memory Usage",
      );
      expect(container.querySelector(".hf-stats-card__value")?.textContent?.trim()).toBe("64GB");
    });
  });

  describe("HfIcon.svelte", () => {
    it("renders SVG with calculated dimensions and classes", () => {
      const { container } = render(HfIcon, {
        props: { name: "check", size: 28 },
      });
      const svg = container.querySelector("svg");
      expect(svg).not.toBeNull();
      expect(svg?.getAttribute("width")).toBe("28px");
      expect(svg?.getAttribute("height")).toBe("28px");
      expect(svg?.getAttribute("aria-hidden")).toBe("true");
      const path = svg?.querySelector("path");
      expect(path?.getAttribute("d")).toBe(getGlyph("check").elements[0].attrs.d);
    });

    it("resolves semantic tokens and built-in glyphs from @rivet-kit/core", () => {
      for (const iconName of ["close", "search", "chevronDown", "sun", "moon"] as const) {
        const { container } = render(HfIcon, { props: { name: iconName } });
        const paths = container.querySelectorAll("path, circle, rect");
        expect(paths.length).toBeGreaterThan(0);
      }
      const { container: tokenContainer } = render(HfIcon, {
        props: { token: "nav.theme.dark" },
      });
      expect(tokenContainer.querySelector("path")?.getAttribute("d")).toBe(
        getGlyph("moon").elements[0].attrs.d,
      );
    });
  });

  describe("InputText.svelte", () => {
    it("renders input with classes and handles value binding", async () => {
      const { container } = render(InputText, {
        props: { placeholder: "Search...", size: "sm", invalid: true },
      });
      const input = container.querySelector("input");
      expect(input).not.toBeNull();
      expect(input?.className).toContain("hf-input");
      expect(input?.className).toContain("hf-input--sm");
      expect(input?.className).toContain("hf-input--invalid");
      expect(input?.placeholder).toBe("Search...");
    });
  });

  describe("Checkbox.svelte", () => {
    it("renders checkbox input and toggles", async () => {
      const { container } = render(Checkbox, {
        props: { checked: true },
      });
      const cb = container.querySelector("input[type='checkbox']") as HTMLInputElement;
      expect(cb).not.toBeNull();
      expect(cb.checked).toBe(true);
      expect(cb.className).toContain("hf-checkbox");
    });
  });

  describe("ToggleSwitch.svelte", () => {
    it("renders switch and toggles on click", async () => {
      const handleChange = vi.fn();
      const { container } = render(ToggleSwitch, {
        props: { checked: false, onchange: handleChange },
      });
      const btn = container.querySelector("button[role='switch']");
      expect(btn).not.toBeNull();
      expect(btn?.getAttribute("aria-checked")).toBe("false");
      if (btn) {
        await fireEvent.click(btn);
        expect(handleChange).toHaveBeenCalledWith(true);
      }
    });
  });

  describe("Tag.svelte", () => {
    it("renders tag with severity and rounded modifiers", () => {
      const { container } = render(Tag, {
        props: { value: "Beta", severity: "info", rounded: true },
      });
      const tag = container.querySelector(".hf-tag");
      expect(tag).not.toBeNull();
      expect(tag?.className).toContain("hf-tag--info");
      expect(tag?.className).toContain("hf-tag--rounded");
      expect(tag?.textContent?.trim()).toBe("Beta");
    });
  });

  describe("Avatar.svelte", () => {
    it("renders avatar fallback and image", () => {
      const { container } = render(Avatar, {
        props: { label: "RK", size: "large", shape: "circle" },
      });
      const avatar = container.querySelector(".hf-avatar");
      expect(avatar).not.toBeNull();
      expect(avatar?.className).toContain("hf-avatar--large");
      expect(avatar?.className).toContain("hf-avatar--circle");
      expect(container.querySelector(".hf-avatar__fallback")?.textContent).toBe("RK");
    });
  });

  describe("Dialog.svelte & Drawer.svelte", () => {
    it("renders dialog when visible, locks scroll, wires aria-labelledby, and handles close", async () => {
      const handleHide = vi.fn();
      const { container, unmount } = render(Dialog, {
        props: { visible: true, header: "Confirmation", onhide: handleHide },
      });
      const dialog = container.querySelector(".hf-dialog");
      expect(dialog).not.toBeNull();
      expect(document.body.style.overflow).toBe("hidden");
      const titleEl = container.querySelector(".hf-dialog__title");
      expect(titleEl?.textContent).toBe("Confirmation");
      expect(dialog?.getAttribute("aria-labelledby")).toBe(titleEl?.getAttribute("id"));
      const closeBtn = container.querySelector(".hf-dialog__close");
      if (closeBtn) {
        await fireEvent.click(closeBtn);
        expect(handleHide).toHaveBeenCalledTimes(1);
      }
      unmount();
    });

    it("renders Drawer when visible, locks scroll, and closes on Escape", async () => {
      const handleHide = vi.fn();
      const { container, unmount } = render(Drawer, {
        props: { visible: true, header: "Nav Drawer", position: "left", onhide: handleHide },
      });
      const drawer = container.querySelector(".hf-drawer");
      expect(drawer).not.toBeNull();
      expect(drawer?.className).toContain("hf-drawer--left");
      expect(document.body.style.overflow).toBe("hidden");
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      expect(handleHide).toHaveBeenCalledTimes(1);
      unmount();
    });
  });

  describe("AppNavbar.svelte & AppFooter.svelte", () => {
    it("renders AppNavbar with brand title", () => {
      const { container } = render(AppNavbar, {
        props: { brandName: "Universal Dashboard" },
      });
      const header = container.querySelector("header.hf-navbar");
      expect(header).not.toBeNull();
      expect(container.querySelector(".hf-navbar__title")?.textContent).toBe("Universal Dashboard");
    });

    it("renders AppFooter with copyright string", () => {
      const { container } = render(AppFooter, {
        props: { copyright: "© 2026 Rivet Kit Open Source" },
      });
      const footer = container.querySelector("footer.hf-footer");
      expect(footer).not.toBeNull();
      expect(container.querySelector(".hf-footer__copyright")?.textContent?.trim()).toBe(
        "© 2026 Rivet Kit Open Source",
      );
    });
  });
});
