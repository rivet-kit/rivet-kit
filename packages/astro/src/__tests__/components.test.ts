import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, it, expect, beforeAll } from "vitest";
import { getGlyph } from "@rivet-kit/core";
import Button from "../components/Button.astro";
import Badge from "../components/Badge.astro";
import Card from "../components/Card.astro";
import StatsCard from "../components/StatsCard.astro";
import HfIcon from "../components/HfIcon.astro";
import AppNavbar from "../components/AppNavbar.astro";
import AppFooter from "../components/AppFooter.astro";
import InputText from "../components/InputText.astro";
import Checkbox from "../components/Checkbox.astro";
import ToggleSwitch from "../components/ToggleSwitch.astro";
import Tag from "../components/Tag.astro";
import Avatar from "../components/Avatar.astro";
import Dialog from "../components/Dialog.astro";

describe("Astro SSR Components Suite", () => {
  let container: AstroContainer;

  beforeAll(async () => {
    container = await AstroContainer.create();
  });

  describe("Button.astro", () => {
    it("renders label, severity class, and button tag", async () => {
      const result = await container.renderToString(Button, {
        props: { label: "Deploy Cluster", severity: "primary", size: "md" },
      });
      expect(result).toContain("<button");
      expect(result).toContain("Deploy Cluster");
      expect(result).toContain("hf-btn");
    });

    it("renders modifier classes for danger severity and sm size", async () => {
      const result = await container.renderToString(Button, {
        props: { label: "Purge", severity: "danger", size: "sm" },
      });
      expect(result).toContain("hf-btn--danger");
      expect(result).toContain("hf-btn--sm");
    });

    it("renders HfIcon when icon prop is provided", async () => {
      const result = await container.renderToString(Button, {
        props: { label: "Deploy", icon: "check" },
      });
      expect(result).toContain("hf-btn__icon");
      expect(result).toContain("<svg");
      expect(result).toContain("hf-icon");
    });

    it("sets disabled attribute when disabled is true", async () => {
      const result = await container.renderToString(Button, {
        props: { label: "Locked", disabled: true },
      });
      expect(result).toContain("disabled");
    });
  });

  describe("Badge.astro", () => {
    it("renders value and severity class", async () => {
      const result = await container.renderToString(Badge, {
        props: { value: "Online", severity: "success" },
      });
      expect(result).toContain("hf-badge");
      expect(result).toContain("hf-badge--success");
      expect(result).toContain("Online");
    });
  });

  describe("Card.astro", () => {
    it("renders title, subtitle, and content container", async () => {
      const result = await container.renderToString(Card, {
        props: { title: "Storage", subtitle: "Block Volumes" },
        slots: { default: "Volume data rendered here" },
      });
      expect(result).toContain("hf-card");
      expect(result).toContain("hf-card__title");
      expect(result).toContain("Storage");
      expect(result).toContain("Volume data rendered here");
    });
  });

  describe("StatsCard.astro", () => {
    it("renders metric label, value, and color attribute", async () => {
      const result = await container.renderToString(StatsCard, {
        props: { label: "Throughput", value: "2.4 GB/s", color: "green", highlight: true },
      });
      expect(result).toContain("hf-stats-card");
      expect(result).toContain('data-color="green"');
      expect(result).toContain("Throughput");
      expect(result).toContain("2.4 GB/s");
    });
  });

  describe("HfIcon.astro", () => {
    it("renders SVG with calculated width, height, role, and built-in glyph paths", async () => {
      const result = await container.renderToString(HfIcon, {
        props: { name: "check", size: 24 },
      });
      expect(result).toContain("<svg");
      expect(result).toContain('width="24px"');
      expect(result).toContain('height="24px"');
      expect(result).toContain('aria-hidden="true"');
      expect(result).toContain(String(getGlyph("check").elements[0].attrs.d));

      const closeResult = await container.renderToString(HfIcon, {
        props: { name: "close", size: 16 },
      });
      expect(closeResult).toContain(String(getGlyph("close").elements[0].attrs.d));
    });
  });

  describe("InputText.astro", () => {
    it("renders input with classes, size, and invalid attributes", async () => {
      const result = await container.renderToString(InputText, {
        props: { placeholder: "Search...", size: "sm", invalid: true, value: "test" },
      });
      expect(result).toContain("<input");
      expect(result).toContain("hf-input");
      expect(result).toContain("hf-input--sm");
      expect(result).toContain("hf-input--invalid");
      expect(result).toContain('placeholder="Search..."');
      expect(result).toContain('value="test"');
    });
  });

  describe("Checkbox.astro", () => {
    it("renders checkbox input with checked attribute", async () => {
      const result = await container.renderToString(Checkbox, {
        props: { checked: true, disabled: false },
      });
      expect(result).toContain('type="checkbox"');
      expect(result).toContain("hf-checkbox");
      expect(result).toContain("checked");
    });
  });

  describe("ToggleSwitch.astro", () => {
    it("renders switch button with active class and thumb", async () => {
      const result = await container.renderToString(ToggleSwitch, {
        props: { checked: true },
      });
      expect(result).toContain('role="switch"');
      expect(result).toContain("hf-toggle-switch");
      expect(result).toContain("hf-toggle-switch--active");
      expect(result).toContain("hf-toggle-switch__thumb");
    });
  });

  describe("Tag.astro", () => {
    it("renders tag with severity and rounded modifiers", async () => {
      const result = await container.renderToString(Tag, {
        props: { value: "Release", severity: "info", rounded: true },
      });
      expect(result).toContain("hf-tag");
      expect(result).toContain("hf-tag--info");
      expect(result).toContain("hf-tag--rounded");
      expect(result).toContain("Release");
    });
  });

  describe("Avatar.astro", () => {
    it("renders avatar fallback and image", async () => {
      const resultFallback = await container.renderToString(Avatar, {
        props: { label: "RK", size: "large", shape: "circle" },
      });
      expect(resultFallback).toContain("hf-avatar");
      expect(resultFallback).toContain("hf-avatar--large");
      expect(resultFallback).toContain("hf-avatar--circle");
      expect(resultFallback).toContain("RK");

      const resultImage = await container.renderToString(Avatar, {
        props: { image: "https://example.com/avatar.png", label: "User" },
      });
      expect(resultImage).toContain("<img");
      expect(resultImage).toContain('src="https://example.com/avatar.png"');
    });
  });

  describe("Dialog.astro", () => {
    it("renders dialog overlay when visible is true", async () => {
      const result = await container.renderToString(Dialog, {
        props: { visible: true, header: "SSR Modal" },
        slots: { default: "Modal content rendered here" },
      });
      expect(result).toContain("hf-dialog");
      expect(result).toContain("hf-dialog__panel");
      expect(result).toContain("SSR Modal");
      expect(result).toContain("Modal content rendered here");
    });
  });

  describe("AppNavbar.astro & AppFooter.astro", () => {
    it("renders navbar with brand name", async () => {
      const result = await container.renderToString(AppNavbar, {
        props: { brandName: "Astro Infrastructure" },
      });
      expect(result).toContain("<header");
      expect(result).toContain("hf-navbar");
      expect(result).toContain("Astro Infrastructure");
    });

    it("renders footer with copyright statement", async () => {
      const result = await container.renderToString(AppFooter, {
        props: { copyright: "© 2026 Rivet Kit Astro" },
      });
      expect(result).toContain("<footer");
      expect(result).toContain("hf-footer");
      expect(result).toContain("© 2026 Rivet Kit Astro");
    });
  });
});
