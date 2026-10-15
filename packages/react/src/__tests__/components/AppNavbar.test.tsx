import { describe, it, expect, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import AppNavbar, { type AppNavbarProps } from "../../components/AppNavbar";

const baseProps: AppNavbarProps = {
  homeTo: "/home",
  brandName: "Rivet Test",
  links: [
    { label: "Dashboard", href: "/dashboard", active: true },
    { label: "Settings", to: "/settings" },
  ],
  locale: "en",
  localeOptions: [
    { label: "English", value: "en" },
    { label: "German", value: "de" },
  ],
  localeAriaLabel: "Select Language",
  themeIcon: "moon",
  themeLabel: "Toggle theme",
  menuOpenLabel: "Open mobile menu",
  menuCloseLabel: "Close mobile menu",
};

describe("React AppNavbar", () => {
  it("renders brand name and default logo", () => {
    render(<AppNavbar {...baseProps} />);
    expect(screen.getByText("Rivet Test")).toBeDefined();
    const brandImg = document.querySelector(".hf-navbar__brand-img");
    expect(brandImg).toBeDefined();
    expect(brandImg?.getAttribute("src")).toBe("/logo-mark.svg");
  });

  it("renders custom logo and leading node if provided", () => {
    render(
      <AppNavbar
        {...baseProps}
        logo={<span data-testid="custom-logo">MyLogo</span>}
        leading={<span data-testid="leading-node">Leading</span>}
      />,
    );
    expect(screen.getByTestId("custom-logo")).toBeDefined();
    expect(screen.getByTestId("leading-node")).toBeDefined();
    expect(screen.queryByText("Rivet Test")).toBeNull();
  });

  it("renders navigation links with active state", () => {
    render(<AppNavbar {...baseProps} />);
    const links = screen.getAllByRole("link");
    const dashLink = links.find((l) => l.textContent === "Dashboard");
    const settingsLink = links.find((l) => l.textContent === "Settings");

    expect(dashLink).toBeDefined();
    expect(dashLink?.getAttribute("href")).toBe("/dashboard");
    expect(dashLink?.className).toContain("hf-navbar__link--active");

    expect(settingsLink).toBeDefined();
    expect(settingsLink?.getAttribute("href")).toBe("/settings");
    expect(settingsLink?.className).not.toContain("hf-navbar__link--active");
  });

  it("updates scrolled state on window scroll", () => {
    render(<AppNavbar {...baseProps} />);
    const header = document.querySelector("header.hf-navbar");
    expect(header?.className).not.toContain("hf-navbar--scrolled");

    act(() => {
      Object.defineProperty(window, "scrollY", { value: 50, writable: true });
      window.dispatchEvent(new Event("scroll"));
    });
    expect(header?.className).toContain("hf-navbar--scrolled");

    act(() => {
      Object.defineProperty(window, "scrollY", { value: 0, writable: true });
      window.dispatchEvent(new Event("scroll"));
    });
    expect(header?.className).not.toContain("hf-navbar--scrolled");
  });

  it("handles locale change and theme toggle in desktop view", () => {
    const handleLocale = vi.fn();
    const handleTheme = vi.fn();
    render(
      <AppNavbar
        {...baseProps}
        onUpdateLocale={handleLocale}
        onToggleTheme={handleTheme}
        actions={<span data-testid="custom-action">Custom Action</span>}
      />,
    );

    expect(screen.getByTestId("custom-action")).toBeDefined();

    const desktopSelect = screen.getByLabelText("Select Language");
    fireEvent.change(desktopSelect, { target: { value: "de" } });
    expect(handleLocale).toHaveBeenCalledWith("de");

    const themeBtn = screen.getByLabelText("Toggle theme");
    fireEvent.click(themeBtn);
    expect(handleTheme).toHaveBeenCalledTimes(1);
  });

  it("hides desktop locale and theme when compactMobile is true", () => {
    render(<AppNavbar {...baseProps} compactMobile />);
    expect(document.querySelector(".hf-navbar__actions-group")).toBeNull();
  });

  it("toggles mobile drawer, interacts with links, and executes drawerActions", () => {
    const handleLocale = vi.fn();
    const handleTheme = vi.fn();
    const { unmount } = render(
      <AppNavbar
        {...baseProps}
        onUpdateLocale={handleLocale}
        onToggleTheme={handleTheme}
        drawerActions={({ close }) => (
          <button data-testid="drawer-action-btn" onClick={close}>
            Custom Close
          </button>
        )}
      />,
    );

    const toggleBtn = screen.getByLabelText("Open mobile menu");
    expect(toggleBtn).toBeDefined();

    // Open mobile menu
    fireEvent.click(toggleBtn);
    expect(screen.getByLabelText("Close mobile menu")).toBeDefined();
    expect(screen.getByTestId("drawer-action-btn")).toBeDefined();

    // Close via drawerAction helper
    fireEvent.click(screen.getByTestId("drawer-action-btn"));
    expect(screen.queryByTestId("drawer-action-btn")).toBeNull();

    // Reopen and click mobile link to close
    fireEvent.click(screen.getByLabelText("Open mobile menu"));
    const mobileDrawer = document.querySelector(".fixed.inset-0.top-16");
    const mobileLinks = mobileDrawer?.querySelectorAll("a");
    const mobileSettingsLink = mobileLinks
      ? Array.from(mobileLinks).find((l) => l.textContent === "Settings")
      : undefined;
    if (mobileSettingsLink) {
      fireEvent.click(mobileSettingsLink);
    }
    expect(screen.queryByTestId("drawer-action-btn")).toBeNull();

    // Reopen and test mobile locale change and theme toggle
    fireEvent.click(screen.getByLabelText("Open mobile menu"));
    const selects = screen.getAllByLabelText("Select Language");
    const mobileSelect = selects[selects.length - 1];
    fireEvent.change(mobileSelect, { target: { value: "de" } });
    expect(handleLocale).toHaveBeenCalledWith("de");

    fireEvent.click(screen.getByLabelText("Open mobile menu"));
    const drawerContainer = document.querySelector(".fixed.inset-0.top-16");
    const mobileThemeBtn = drawerContainer?.querySelector(".hf-btn--ghost");
    if (mobileThemeBtn) {
      fireEvent.click(mobileThemeBtn);
    }
    expect(handleTheme).toHaveBeenCalled();

    unmount();
  });
});
