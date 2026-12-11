import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, within } from "@testing-library/react";
import App from "../App";
import { allComponents, sampleComponents, getStatusSeverity } from "../data/components";
import { buildFrameworkCodeSnippet } from "../sections/playground/PlaygroundPreviewPanel";

describe("Landing App", () => {
  let errorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    });
  });

  afterEach(() => {
    cleanup();
    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it("renders hero, architecture, comparison, icon browser, playground, and catalog sections without console errors", () => {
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

  it("toggles between dark and light themes", () => {
    render(<App />);

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");

    const themeButton = screen.getByRole("button", { name: /Dark Theme/i });
    fireEvent.click(themeButton);

    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(document.documentElement.classList.contains("light")).toBe(true);

    const lightThemeButton = screen.getByRole("button", { name: /Light Theme/i });
    fireEvent.click(lightThemeButton);

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  it("filters the component catalog by search query, category pill, and view mode", () => {
    const { container } = render(<App />);
    const catalogSection = container.querySelector("#catalog") as HTMLElement;
    expect(catalogSection).toBeTruthy();

    // Switch to Use Cases cards view so all matching items are rendered without pagination
    fireEvent.click(within(catalogSection).getByRole("button", { name: "Use Cases" }));

    const searchInput = within(catalogSection).getByPlaceholderText(
      /Search primitives & use cases/i,
    );
    fireEvent.change(searchInput, { target: { value: "DataTable" } });

    expect(within(catalogSection).getByText("DataTable")).toBeTruthy();
    expect(within(catalogSection).queryByText("AppNavbar")).toBeNull();

    // Clear search and filter by Feedback category
    fireEvent.change(searchInput, { target: { value: "" } });
    fireEvent.click(within(catalogSection).getByRole("button", { name: "Feedback" }));

    expect(within(catalogSection).getByText("Toast")).toBeTruthy();
    expect(within(catalogSection).getByText("InlineMessage")).toBeTruthy();
    expect(within(catalogSection).queryByText("DataTable")).toBeNull();
  });

  it("filters icons in the icon browser and copies JSX on click", () => {
    const { container } = render(<App />);
    const iconsSection = container.querySelector("#icons") as HTMLElement;
    expect(iconsSection).toBeTruthy();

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

  it("supports interactive playground tabs, chip removal & restore, overlays, and reset defaults", () => {
    const { container } = render(<App />);
    const playground = container.querySelector("#playground") as HTMLElement;
    expect(playground).toBeTruthy();

    // Edit cluster name in Forms tab
    const clusterInput = within(playground).getByPlaceholderText(/Enter cluster name/i);
    fireEvent.change(clusterInput, { target: { value: "Staging Cluster" } });
    expect(within(playground).getByText("Staging Cluster")).toBeTruthy();

    // Switch to Metrics & Telemetry tab and remove the Encrypted chip
    fireEvent.click(within(playground).getByRole("button", { name: "Metrics & Telemetry" }));
    expect(within(playground).getByText("Encrypted")).toBeTruthy();

    const removeButtons = playground.querySelectorAll(
      "button[aria-label='Remove'], .hf-chip__remove, .rk-chip__remove",
    );
    expect(removeButtons.length).toBeGreaterThan(0);
    fireEvent.click(removeButtons[0] as HTMLElement);

    expect(within(playground).queryByText("Encrypted")).toBeNull();
    const restoreBtn = within(playground).getByRole("button", { name: /Restore Encrypted Chip/i });
    fireEvent.click(restoreBtn);
    expect(within(playground).getByText("Encrypted")).toBeTruthy();

    // Switch to Overlays & Alerts tab and open Dialog + Drawer
    fireEvent.click(within(playground).getByRole("button", { name: "Overlays & Alerts" }));
    fireEvent.click(within(playground).getByRole("button", { name: /Open Inspection Dialog/i }));
    expect(screen.getByText("Cluster Node Inspection")).toBeTruthy();

    // Reset defaults
    fireEvent.click(within(playground).getByRole("button", { name: /Reset Defaults/i }));
    expect(within(playground).getByText("Production Cluster")).toBeTruthy();
  });

  it("exports catalog data helpers and framework code snippets accurately", () => {
    expect(allComponents.length).toBeGreaterThanOrEqual(30);
    expect(sampleComponents).toBe(allComponents);
    expect(getStatusSeverity("Ready")).toBe("success");
    expect(getStatusSeverity("Island")).toBe("info");
    expect(getStatusSeverity("Styling In Progress")).toBe("warn");
    expect(getStatusSeverity("Preview")).toBe("secondary");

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
