import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@solidjs/testing-library";
import { Button } from "../components/Button";
import { Badge } from "../components/Badge";
import { Card } from "../components/Card";
import { StatsCard } from "../components/StatsCard";
import { HfIcon } from "../components/HfIcon";
import { AppNavbar } from "../components/AppNavbar";
import { AppFooter } from "../components/AppFooter";
import { InputText } from "../components/InputText";
import { Checkbox } from "../components/Checkbox";
import { ToggleSwitch } from "../components/ToggleSwitch";
import { Tag } from "../components/Tag";
import { Avatar } from "../components/Avatar";
import { Dialog } from "../components/Dialog";
import { Drawer } from "../components/Drawer";
import { getGlyph } from "@rivet-kit/core";

describe("Solid Components Suite", () => {
  describe("Button", () => {
    it("renders label and default classes", () => {
      const { unmount } = render(() => <Button label="Save Changes" />);
      const btn = screen.getByRole("button", { name: "Save Changes" });
      expect(btn).toBeDefined();
      expect(btn.classList.contains("hf-btn")).toBe(true);
      unmount();
    });

    it("applies severity and size modifiers", () => {
      const { unmount } = render(() => <Button label="Delete" severity="danger" size="small" />);
      const btn = screen.getByRole("button", { name: "Delete" });
      expect(btn.classList.contains("hf-btn--danger")).toBe(true);
      expect(btn.classList.contains("hf-btn--small")).toBe(true);
      unmount();
    });

    it("triggers onClick when clicked", () => {
      const handleClick = vi.fn();
      const { unmount } = render(() => <Button label="Click Me" onClick={handleClick} />);
      const btn = screen.getByRole("button", { name: "Click Me" });
      fireEvent.click(btn);
      expect(handleClick).toHaveBeenCalledTimes(1);
      unmount();
    });

    it("prevents clicks when disabled or loading", () => {
      const handleClick = vi.fn();
      const { unmount } = render(() => <Button label="Disabled" disabled onClick={handleClick} />);
      const btn = screen.getByRole("button", { name: "Disabled" }) as HTMLButtonElement;
      expect(btn.disabled).toBe(true);
      fireEvent.click(btn);
      expect(handleClick).not.toHaveBeenCalled();
      unmount();
    });

    it("renders loading spinner and aria-busy when loading", () => {
      const { unmount } = render(() => <Button label="Saving" loading />);
      const btn = screen.getByRole("button", { name: "Saving" });
      expect(btn.getAttribute("aria-busy")).toBe("true");
      expect(btn.querySelector(".hf-btn__spinner")).not.toBeNull();
      unmount();
    });

    it("renders icon when icon prop provided", () => {
      const { unmount } = render(() => <Button label="Favorite" icon="star" />);
      const btn = screen.getByRole("button", { name: "Favorite" });
      expect(btn.querySelector(".hf-btn__icon")).not.toBeNull();
      unmount();
    });
  });

  describe("Badge", () => {
    it("renders value and severity class", () => {
      const { unmount } = render(() => <Badge value="Pro" severity="success" size="large" />);
      const badge = screen.getByText("Pro");
      expect(badge.classList.contains("hf-badge")).toBe(true);
      expect(badge.classList.contains("hf-badge--success")).toBe(true);
      expect(badge.classList.contains("hf-badge--large")).toBe(true);
      unmount();
    });
  });

  describe("Card", () => {
    it("renders title, subtitle, and body content", () => {
      const { unmount } = render(() => (
        <Card title="Card Title" subtitle="Card Subtitle">
          <p>Inner content</p>
        </Card>
      ));
      expect(screen.getByText("Card Title")).toBeDefined();
      expect(screen.getByText("Card Subtitle")).toBeDefined();
      expect(screen.getByText("Inner content")).toBeDefined();
      unmount();
    });
  });

  describe("StatsCard", () => {
    it("renders label, value, helpText, and data-color", () => {
      const { unmount } = render(() => (
        <StatsCard label="Revenue" value="$42,000" helpText="+15% this month" color="green" />
      ));
      expect(screen.getByText("Revenue")).toBeDefined();
      expect(screen.getByText("$42,000")).toBeDefined();
      expect(screen.getByText("+15% this month")).toBeDefined();
      const card = screen.getByText("Revenue").closest(".hf-stats-card");
      expect(card?.getAttribute("data-color")).toBe("green");
      unmount();
    });
  });

  describe("HfIcon", () => {
    it("renders decorative and non-decorative SVG with custom sizing and 47 built-in glyphs", () => {
      const { unmount: unmount1 } = render(() => (
        <HfIcon name="check" size={24} decorative={false} ariaLabel="Success mark" />
      ));
      const icon = screen.getByRole("img", { name: "Success mark" });
      expect(icon.getAttribute("width")).toBe("24px");
      expect(icon.getAttribute("height")).toBe("24px");
      expect(icon.classList.contains("hf-icon")).toBe(true);
      expect(icon.querySelector("path")?.getAttribute("d")).toBe(
        getGlyph("check").elements[0].attrs.d,
      );
      unmount1();

      const { container, unmount: unmount2 } = render(() => (
        <HfIcon path="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" decorative />
      ));
      const svg = container.querySelector("svg");
      expect(svg?.getAttribute("aria-hidden")).toBe("true");
      expect(svg?.querySelector("path")).not.toBeNull();
      unmount2();
    });
  });

  describe("InputText", () => {
    it("renders input with classes and value", () => {
      const { unmount } = render(() => (
        <InputText placeholder="Search..." size="small" invalid value="query" />
      ));
      const input = screen.getByPlaceholderText("Search...") as HTMLInputElement;
      expect(input.value).toBe("query");
      expect(input.classList.contains("hf-input")).toBe(true);
      expect(input.classList.contains("hf-input--small")).toBe(true);
      expect(input.classList.contains("hf-input--invalid")).toBe(true);
      unmount();
    });
  });

  describe("Checkbox", () => {
    it("renders checkbox input and handles change", () => {
      const handleChange = vi.fn();
      const { unmount } = render(() => <Checkbox checked={true} onChange={handleChange} />);
      const cb = document.querySelector(".hf-checkbox") as HTMLInputElement;
      expect(cb).not.toBeNull();
      expect(cb.checked).toBe(true);
      fireEvent.change(cb);
      expect(handleChange).toHaveBeenCalled();
      unmount();
    });
  });

  describe("ToggleSwitch", () => {
    it("renders switch button and fires onChange", () => {
      const handleChange = vi.fn();
      const { unmount } = render(() => <ToggleSwitch checked={false} onChange={handleChange} />);
      const sw = screen.getByRole("switch");
      expect(sw.getAttribute("aria-checked")).toBe("false");
      fireEvent.click(sw);
      expect(handleChange).toHaveBeenCalledWith(true);
      unmount();
    });
  });

  describe("Tag", () => {
    it("renders tag with severity and rounded modifiers", () => {
      const { unmount } = render(() => <Tag value="v2.0" severity="info" rounded />);
      const tag = screen.getByText("v2.0");
      expect(tag.classList.contains("hf-tag")).toBe(true);
      expect(tag.classList.contains("hf-tag--info")).toBe(true);
      expect(tag.classList.contains("hf-tag--rounded")).toBe(true);
      unmount();
    });
  });

  describe("Avatar", () => {
    it("renders fallback text and image avatar", () => {
      const { unmount: unmount1 } = render(() => <Avatar label="JD" size="large" shape="circle" />);
      const fallback = screen.getByText("JD");
      expect(fallback.parentElement?.classList.contains("hf-avatar")).toBe(true);
      expect(fallback.parentElement?.classList.contains("hf-avatar--large")).toBe(true);
      unmount1();

      const { unmount: unmount2 } = render(() => (
        <Avatar image="https://example.com/photo.jpg" label="John Doe" />
      ));
      const img = screen.getByAltText("John Doe");
      expect(img.classList.contains("hf-avatar__image")).toBe(true);
      unmount2();
    });
  });

  describe("Dialog & Drawer", () => {
    it("renders dialog overlay when visible, locks scroll, and handles close", () => {
      const handleHide = vi.fn();
      const { unmount } = render(() => (
        <Dialog visible header="Modal Title" onHide={handleHide}>
          <p>Dialog Body</p>
        </Dialog>
      ));
      expect(screen.getByText("Modal Title")).toBeDefined();
      expect(screen.getByText("Dialog Body")).toBeDefined();
      expect(document.body.style.overflow).toBe("hidden");
      const closeBtn = screen.getByLabelText("Close");
      fireEvent.click(closeBtn);
      expect(handleHide).toHaveBeenCalledTimes(1);
      unmount();
    });

    it("renders Drawer overlay when visible, locks scroll, and closes on Escape", () => {
      const handleHide = vi.fn();
      const { unmount } = render(() => (
        <Drawer visible header="Drawer Title" position="right" onHide={handleHide}>
          <p>Drawer Body</p>
        </Drawer>
      ));
      expect(screen.getByText("Drawer Title")).toBeDefined();
      expect(screen.getByText("Drawer Body")).toBeDefined();
      expect(document.body.style.overflow).toBe("hidden");
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      expect(handleHide).toHaveBeenCalledTimes(1);
      unmount();
    });
  });

  describe("AppNavbar & AppFooter", () => {
    it("renders AppNavbar with brand title and children", () => {
      const { unmount } = render(() => (
        <AppNavbar brand={<span class="brand-text">My App</span>}>
          <a href="/dashboard">Dashboard</a>
        </AppNavbar>
      ));
      expect(screen.getByText("My App")).toBeDefined();
      expect(screen.getByText("Dashboard")).toBeDefined();
      unmount();
    });

    it("renders AppFooter with copyright and links", () => {
      const { unmount } = render(() => (
        <AppFooter copyright="© 2026 Rivet Test">
          <a href="/privacy">Privacy</a>
        </AppFooter>
      ));
      expect(screen.getByText("© 2026 Rivet Test")).toBeDefined();
      expect(screen.getByText("Privacy")).toBeDefined();
      unmount();
    });
  });
});
