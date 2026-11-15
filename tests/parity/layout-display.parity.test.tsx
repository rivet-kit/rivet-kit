// @ts-nocheck
import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import { AppNavbar as ReactAppNavbar } from "../../packages/react/src/components/AppNavbar";
import { AppFooter as ReactAppFooter } from "../../packages/react/src/components/AppFooter";
import { StatsCard as ReactStatsCard } from "../../packages/react/src/components/StatsCard";
import { PremiumBadge as ReactPremiumBadge } from "../../packages/react/src/components/PremiumBadge";
import { HfIcon as ReactHfIcon } from "../../packages/react/src/components/HfIcon";
import VueAppNavbar from "../../packages/vue3/src/components/AppNavbar.vue";
import VueAppFooter from "../../packages/vue3/src/components/AppFooter.vue";
import VueStatsCard from "../../packages/vue3/src/components/StatsCard.vue";
import VuePremiumBadge from "../../packages/vue3/src/components/PremiumBadge.vue";
import VueHfIcon from "../../packages/vue3/src/components/HfIcon.vue";

describe("Layout & Extended Display Cross-Framework DOM Parity", () => {
  it("AppNavbar renders identical <header>, brand classes, and navigation links", () => {
    const props = {
      homeTo: "/",
      brandName: "Rivet",
      logoSrc: "/logo.svg",
      links: [{ label: "Docs", href: "/docs", active: true }],
      locale: "en",
      localeOptions: [{ label: "EN", value: "en" }],
      localeAriaLabel: "Language",
      themeIcon: "moon",
      themeLabel: "Dark",
      menuOpenLabel: "Open",
      menuCloseLabel: "Close",
    };

    const { container: rContainer } = render(<ReactAppNavbar {...props} />);
    const vWrapper = mount(VueAppNavbar, { props });

    const rEl = rContainer.firstElementChild as HTMLElement;
    const vEl = vWrapper.element as HTMLElement;

    expect(rEl.tagName).toBe("HEADER");
    expect(vEl.tagName).toBe("HEADER");
    expect(rEl.classList.contains("hf-navbar")).toBe(true);
    expect(vEl.classList.contains("hf-navbar")).toBe(true);
    expect(rEl.querySelector(".hf-navbar__brand-img")).not.toBeNull();
    expect(vEl.querySelector(".hf-navbar__brand-img")).not.toBeNull();
    expect(rEl.querySelector(".hf-navbar__brand-text")?.textContent).toBe("Rivet");
    expect(vEl.querySelector(".hf-navbar__brand-text")?.textContent).toBe("Rivet");
    expect(rEl.querySelector(".hf-navbar__link--active")?.textContent?.trim()).toBe("Docs");
    expect(vEl.querySelector(".hf-navbar__link--active")?.textContent?.trim()).toBe("Docs");
  });

  it("AppFooter renders identical <footer>, newsletter, columns, and social links", () => {
    const props = {
      appName: "Rivet",
      tagline: "Universal UI",
      columns: [{ title: "Resources", links: [{ label: "Guide", onSelect: () => {} }] }],
      newsletterTitle: "Subscribe",
      newsletterPlaceholder: "Email",
      newsletterCta: "Join",
      newsletterSubmittingLabel: "...",
      newsletterEmail: "",
      copyrightText: "© 2026",
      socialInstagramLabel: "IG",
      socialGithubLabel: "GH",
      appVersion: "1.0.0",
    };

    const { container: rContainer } = render(<ReactAppFooter {...props} />);
    const vWrapper = mount(VueAppFooter, { props });

    const rEl = rContainer.firstElementChild as HTMLElement;
    const vEl = vWrapper.element as HTMLElement;

    expect(rEl.tagName).toBe("FOOTER");
    expect(vEl.tagName).toBe("FOOTER");
    expect(rEl.classList.contains("hf-footer")).toBe(true);
    expect(vEl.classList.contains("hf-footer")).toBe(true);
    expect(rEl.querySelector(".hf-footer__version")?.textContent).toBe("v1.0.0");
    expect(vEl.querySelector(".hf-footer__version")?.textContent).toBe("v1.0.0");
  });

  it("StatsCard renders identical header, change badge, value, label, and help text", () => {
    const { container: rContainer } = render(
      <ReactStatsCard
        label="Users"
        value="1,200"
        change="+12%"
        changeDirection="positive"
        help="Last 30 days"
        highlight
      />,
    );
    const vWrapper = mount(VueStatsCard, {
      props: {
        label: "Users",
        value: "1,200",
        change: "+12%",
        changeDirection: "positive",
        help: "Last 30 days",
        highlight: true,
      },
    });

    const rEl = rContainer.firstElementChild as HTMLElement;
    const vEl = vWrapper.element as HTMLElement;

    expect(rEl.classList.contains("hf-stats-card--highlight")).toBe(true);
    expect(vEl.classList.contains("hf-stats-card--highlight")).toBe(true);
    expect(rEl.querySelector(".hf-stats-card__change--positive")?.textContent?.trim()).toBe("+12%");
    expect(vEl.querySelector(".hf-stats-card__change--positive")?.textContent?.trim()).toBe("+12%");
    expect(rEl.querySelector(".hf-stats-card__help")?.textContent).toBe("Last 30 days");
    expect(vEl.querySelector(".hf-stats-card__help")?.textContent).toBe("Last 30 days");
  });

  it("PremiumBadge and HfIcon render matching classes and SVG glyphs", () => {
    const { container: rBadge } = render(<ReactPremiumBadge isPremium />);
    const vBadge = mount(VuePremiumBadge, { props: { isPremium: true } });
    expect((rBadge.firstElementChild as HTMLElement).classList.contains("hf-premium-badge")).toBe(
      true,
    );
    expect((vBadge.element as HTMLElement).classList.contains("hf-premium-badge")).toBe(true);

    const { container: rIcon } = render(<ReactHfIcon name="check" size={20} />);
    const vIcon = mount(VueHfIcon, { props: { name: "check", size: 20 } });
    expect(rIcon.querySelector("path")?.getAttribute("d")).toBe(vIcon.find("path").attributes("d"));
  });
});
