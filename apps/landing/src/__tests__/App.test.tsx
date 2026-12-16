import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, within, act } from "@testing-library/react";
import App from "../App";
import { allComponents, sampleComponents, getStatusSeverity } from "../data/components";
import { FOOTER_COLUMNS, getInstallCommand } from "../data/navigation";
import { buildFrameworkCodeSnippet } from "../sections/playground/PlaygroundPreviewPanel";

describe("Landing App", () => {
  let errorSpy: ReturnType<typeof vi.spyOn>;
  let scrollIntoViewMock: ReturnType<typeof vi.fn>;
  let openSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    scrollIntoViewMock = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoViewMock as unknown as (
      arg?: boolean | ScrollIntoViewOptions,
    ) => void;
    openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    cleanup();
    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
    openSpy.mockRestore();
  });

  it("renders all landing sections without console errors", () => {
    render(<App />);

    expect(screen.getByText(/Universal Frontend Kit/i)).toBeTruthy();
    expect(
      screen.getByText(/One Shared Contract\. Seven Output Targets\. Zero API Drift\./i),
    ).toBeTruthy();
    expect(screen.getByText(/Why Rivet Kit Outperforms the Alternatives/i)).toBeTruthy();
    expect(screen.getByText(/Zero-Friction External Icons/i)).toBeTruthy();
    expect(screen.getByText(/Multi-Domain Interactive Playground/i)).toBeTruthy();
    expect(screen.getByText(/48 Universal Primitives & Multi-Ecosystem Matrix/i)).toBeTruthy();
  });

  it("supports navbar links, framework switcher, locale selection, theme toggle, and newsletter submit", () => {
    vi.useFakeTimers();
    const { container } = render(<App />);

    // Verify navbar navigation links
    const header = container.querySelector("header") as HTMLElement;
    expect(header).toBeTruthy();
    for (const label of [
      "Architecture",
      "Comparison",
      "Extensible Icons",
      "Playground",
      "Catalog",
    ]) {
      expect(within(header).getByText(label)).toBeTruthy();
    }

    // Switch frameworks via navbar buttons
    for (const label of ["Vue 3", "Astro", "Svelte", "Solid", "Rust", "Go", "React"]) {
      fireEvent.click(within(header).getByRole("button", { name: label }));
    }

    // Switch locale
    const localeSelect = within(header).getByLabelText("Language Selection") as HTMLSelectElement;
    fireEvent.change(localeSelect, { target: { value: "de" } });
    expect(localeSelect.value).toBe("de");
    fireEvent.change(localeSelect, { target: { value: "fr" } });
    expect(localeSelect.value).toBe("fr");

    // Toggle theme dark -> light -> dark
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    fireEvent.click(screen.getByRole("button", { name: /Dark Theme/i }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(document.documentElement.classList.contains("light")).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: /Light Theme/i }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");

    // Submit newsletter form
    const emailInput = screen.getByPlaceholderText(
      /Enter your engineering email/i,
    ) as HTMLInputElement;
    fireEvent.change(emailInput, { target: { value: "dev@rivetkit.dev" } });
    expect(emailInput.value).toBe("dev@rivetkit.dev");

    const subscribeBtn = screen.getByRole("button", { name: /Subscribe/i });
    fireEvent.submit(subscribeBtn.closest("form") as HTMLFormElement);
    expect(screen.getByRole("button", { name: /Subscribing/i })).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(650);
    });
    expect(emailInput.value).toBe("");
    expect(screen.getByText("Subscribed!")).toBeTruthy();

    // Verify footer link callbacks
    for (const col of FOOTER_COLUMNS) {
      for (const link of col.links) {
        link.onSelect();
      }
    }
    expect(openSpy).toHaveBeenCalled();
    expect(scrollIntoViewMock).toHaveBeenCalled();
  });

  it("handles HeroSection framework pills, CLI copy command, and CTA actions", () => {
    vi.useFakeTimers();
    const { container } = render(<App />);
    const heroSection = container.querySelector("section") as HTMLElement;
    expect(heroSection).toBeTruthy();

    const frameworks: Array<[RegExp, string]> = [
      [/Vue 3/i, "npm install @rivet-kit/vue3 @rivet-kit/core"],
      [/Svelte 5/i, "npm install @rivet-kit/svelte @rivet-kit/core"],
      [/Astro/i, "npm install @rivet-kit/astro @rivet-kit/core"],
      [/SolidJS/i, "npm install @rivet-kit/solid @rivet-kit/core"],
      [/Rust \(crates\)/i, "cargo add rivet-kit"],
      [/Go \(pkg\)/i, "go get github.com/rivet-kit/rivet-kit/pkg/rivetkit"],
      [/React/i, "npm install @rivet-kit/react @rivet-kit/core"],
    ];

    for (const [btnPattern, expectedCmd] of frameworks) {
      fireEvent.click(within(heroSection).getByRole("button", { name: btnPattern }));
      expect(within(heroSection).getByText(expectedCmd)).toBeTruthy();
    }

    // Copy CLI command for Rust, Go, and React
    fireEvent.click(within(heroSection).getByRole("button", { name: /Rust \(crates\)/i }));
    fireEvent.click(within(heroSection).getByTitle("Copy Install Command"));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("cargo add rivet-kit");
    expect(within(heroSection).getByText("Copied")).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(2100);
    });
    expect(within(heroSection).getByText("Copy")).toBeTruthy();

    fireEvent.click(within(heroSection).getByRole("button", { name: /Go \(pkg\)/i }));
    fireEvent.click(within(heroSection).getByTitle("Copy Install Command"));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
      "go get github.com/rivet-kit/rivet-kit/pkg/rivetkit",
    );

    // CTA buttons: toast + smooth scroll
    fireEvent.click(within(heroSection).getByRole("button", { name: /Get Started with GO/i }));
    expect(screen.getByText("Universal Contract Verified")).toBeTruthy();

    fireEvent.click(within(heroSection).getByRole("button", { name: /Explore 48 Primitives/i }));
    fireEvent.click(within(heroSection).getByRole("button", { name: /Interactive Playground/i }));
    expect(scrollIntoViewMock).toHaveBeenCalledTimes(2);
  });

  it("switches all tabs in ArchitectureSection and syncs framework snippets", () => {
    const { container } = render(<App />);
    const archSection = container.querySelector("#architecture") as HTMLElement;
    expect(archSection).toBeTruthy();

    const tabChecks: Array<[string, RegExp]> = [
      ["Vue 3", /@rivet-kit\/vue3/],
      ["Svelte 5", /@rivet-kit\/svelte/],
      ["Astro", /@rivet-kit\/astro/],
      ["SolidJS", /@rivet-kit\/solid/],
      ["Rust (Cargo)", /use rivet_kit::components/],
      ["Go (pkg)", /rivetkit\.ButtonVariantSolid/],
      ["Core Spec", /Canonical contracts in @rivet-kit\/core/],
      ["React", /@rivet-kit\/react/],
    ];

    for (const [tabLabel, snippetMatch] of tabChecks) {
      fireEvent.click(within(archSection).getByRole("tab", { name: tabLabel }));
      expect(within(archSection).getByText(snippetMatch)).toBeTruthy();
    }
  });

  it("handles PlaygroundFormsPanel controls, framework switcher, and preview updates", () => {
    const { container } = render(<App />);
    const playground = container.querySelector("#playground") as HTMLElement;
    expect(playground).toBeTruthy();

    // Cluster Name InputText (including empty fallback)
    const clusterInput = within(playground).getByPlaceholderText(/Enter cluster name/i);
    fireEvent.change(clusterInput, { target: { value: "" } });
    expect(within(playground).getByText("Universal Cluster")).toBeTruthy();
    fireEvent.change(clusterInput, { target: { value: "Staging Cluster" } });
    expect(within(playground).getByText("Staging Cluster")).toBeTruthy();

    // Security Passphrase Password input
    const passwordInput = within(playground).getByPlaceholderText(
      /Enter secure key/i,
    ) as HTMLInputElement;
    fireEvent.change(passwordInput, { target: { value: "new-secret-key" } });
    expect(passwordInput.value).toBe("new-secret-key");

    // Cloud provider Select
    const selectEl = playground.querySelector("select") as HTMLSelectElement;
    expect(selectEl).toBeTruthy();
    fireEvent.change(selectEl, { target: { value: "gcp" } });
    expect(within(playground).getByText(/Cloud: GCP \| SLA:/i)).toBeTruthy();

    // ToggleSwitch (HA Replication)
    const toggleSwitch = playground.querySelector(
      "input[type='checkbox'], [role='switch']",
    ) as HTMLElement;
    expect(toggleSwitch).toBeTruthy();
    fireEvent.click(toggleSwitch);
    expect(within(playground).getByText("Standby")).toBeTruthy();

    // Slider (Node Capacity)
    const slider = playground.querySelector("input[type='range']") as HTMLInputElement;
    expect(slider).toBeTruthy();
    fireEvent.change(slider, { target: { value: "60" } });
    expect(within(playground).getAllByText("60%").length).toBeGreaterThan(0);

    // Rating (Reliability SLA)
    const ratingStars = playground.querySelectorAll(
      ".hf-rating__item, .rk-rating__item, [role='radio']",
    );
    if (ratingStars.length >= 3) {
      fireEvent.click(ratingStars[2] as HTMLElement);
    }

    // Playground framework toggle buttons
    for (const label of ["Vue 3", "Astro", "Svelte", "Solid", "React"]) {
      fireEvent.click(within(playground).getByRole("button", { name: label }));
    }

    // Trigger Universal Toast & Reset Defaults
    fireEvent.click(within(playground).getByRole("button", { name: /Trigger Universal Toast/i }));
    expect(screen.getByText(/Running flawlessly in @rivet-kit\/react!/i)).toBeTruthy();

    fireEvent.click(within(playground).getByRole("button", { name: /Reset Defaults/i }));
    expect(within(playground).getByText("Production Cluster")).toBeTruthy();
  });

  it("handles PlaygroundMetricsPanel chips and PlaygroundOverlaysPanel dialogs, drawers, and toasts", () => {
    const { container } = render(<App />);
    const playground = container.querySelector("#playground") as HTMLElement;

    // Metrics & Telemetry tab: remove and restore Encrypted chip
    fireEvent.click(within(playground).getByRole("button", { name: "Metrics & Telemetry" }));
    expect(within(playground).getByText("Encrypted")).toBeTruthy();
    const removeButtons = playground.querySelectorAll(
      "button[aria-label='Remove'], .hf-chip__remove, .rk-chip__remove",
    );
    fireEvent.click(removeButtons[0] as HTMLElement);
    expect(within(playground).queryByText("Encrypted")).toBeNull();
    fireEvent.click(within(playground).getByRole("button", { name: /Restore Encrypted Chip/i }));
    expect(within(playground).getByText("Encrypted")).toBeTruthy();

    // Overlays & Alerts tab: open/close dialog, confirm dialog, open/close drawer, trigger all toasts
    fireEvent.click(within(playground).getByRole("button", { name: "Overlays & Alerts" }));

    fireEvent.click(within(playground).getByRole("button", { name: /Open Inspection Dialog/i }));
    expect(screen.getByText("Cluster Node Inspection")).toBeTruthy();
    const closeButtons = screen.getAllByRole("button", { name: "Close" });
    fireEvent.click(closeButtons[closeButtons.length - 1]);
    expect(screen.queryByText("Cluster Node Inspection")).toBeNull();

    fireEvent.click(within(playground).getByRole("button", { name: /Open Inspection Dialog/i }));
    fireEvent.click(screen.getByRole("button", { name: "Confirm Action" }));
    expect(screen.queryByText("Cluster Node Inspection")).toBeNull();
    expect(screen.getByText("Cluster Action Confirmed")).toBeTruthy();

    fireEvent.click(within(playground).getByRole("button", { name: /Open Sidebar Drawer/i }));
    expect(screen.getByText("System Inspection Drawer")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Close Drawer" }));
    expect(screen.queryByText("System Inspection Drawer")).toBeNull();

    for (const [btnName, summary] of [
      ["Success Toast", "SUCCESS Notification"],
      ["Info Toast", "INFO Notification"],
      ["Warning Toast", "WARN Notification"],
      ["Danger Toast", "ERROR Notification"],
    ]) {
      fireEvent.click(within(playground).getByRole("button", { name: btnName }));
      expect(screen.getByText(summary)).toBeTruthy();
    }
  });

  it("filters the component catalog by search query, category pill, and view mode", () => {
    const { container } = render(<App />);
    const catalogSection = container.querySelector("#catalog") as HTMLElement;

    fireEvent.click(within(catalogSection).getByRole("button", { name: "Use Cases" }));
    const searchInput = within(catalogSection).getByPlaceholderText(
      /Search primitives & use cases/i,
    );
    fireEvent.change(searchInput, { target: { value: "DataTable" } });
    expect(within(catalogSection).getByText("DataTable")).toBeTruthy();
    expect(within(catalogSection).queryByText("AppNavbar")).toBeNull();

    fireEvent.change(searchInput, { target: { value: "" } });
    fireEvent.click(within(catalogSection).getByRole("button", { name: "Feedback" }));
    expect(within(catalogSection).getByText("Toast")).toBeTruthy();
    expect(within(catalogSection).getByText("InlineMessage")).toBeTruthy();
    expect(within(catalogSection).queryByText("DataTable")).toBeNull();

    // Switch back to Matrix table view
    fireEvent.click(within(catalogSection).getByRole("button", { name: "Matrix" }));
    expect(within(catalogSection).getByText("Component & Use Case")).toBeTruthy();
  });

  it("filters icons in the icon browser and copies JSX on click", () => {
    const { container } = render(<App />);
    const iconsSection = container.querySelector("#icons") as HTMLElement;

    const searchInput = within(iconsSection).getByPlaceholderText(/Search icons/i);
    fireEvent.change(searchInput, { target: { value: "rocket" } });

    const rocketBtn = within(iconsSection).getByRole("button", { name: /mdi:rocket/i });
    expect(rocketBtn).toBeTruthy();
    expect(within(iconsSection).queryByRole("button", { name: /mdi:database/i })).toBeNull();

    fireEvent.click(rocketBtn);
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
      '<HfIcon name="mdi:rocket" size={24} />',
    );
  });

  it("exports catalog data helpers, install command helper, and framework code snippets accurately", () => {
    expect(allComponents.length).toBeGreaterThanOrEqual(30);
    expect(sampleComponents).toBe(allComponents);
    expect(getStatusSeverity("Ready")).toBe("success");
    expect(getStatusSeverity("Island")).toBe("info");
    expect(getStatusSeverity("Styling In Progress")).toBe("warn");
    expect(getStatusSeverity("Preview")).toBe("secondary");

    expect(getInstallCommand("rust")).toBe("cargo add rivet-kit");
    expect(getInstallCommand("go")).toBe("go get github.com/rivet-kit/rivet-kit/pkg/rivetkit");
    expect(getInstallCommand("react")).toBe("npm install @rivet-kit/react @rivet-kit/core");

    expect(buildFrameworkCodeSnippet("vue3", "App", "aws", true, 80, 5)).toContain(
      ":value=\"80 + '%'\"",
    );
    expect(buildFrameworkCodeSnippet("astro", "App", "gcp", false, 50, 4)).toContain(
      "@rivet-kit/astro",
    );
    expect(buildFrameworkCodeSnippet("svelte", "App", "azure", true, 90, 5)).toContain(
      "@rivet-kit/svelte",
    );
    expect(buildFrameworkCodeSnippet("solid", "App", "aws", true, 75, 3)).toContain(
      "@rivet-kit/solid",
    );
    expect(buildFrameworkCodeSnippet("react", "App", "aws", true, 85, 5)).toContain('title="App"');
  });
});
