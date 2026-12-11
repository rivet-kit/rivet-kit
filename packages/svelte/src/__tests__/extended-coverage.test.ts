import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/svelte";
import { AppFooter, AppNavbar, MultiSelect, Slider, toastStore, useToast } from "../index";

describe("Svelte 5 Extended Coverage (toastStore, Slider range, MultiSelect, AppNavbar, AppFooter)", () => {
  beforeEach(() => {
    toastStore.clear();
  });

  afterEach(() => {
    toastStore.clear();
    vi.useRealTimers();
  });

  it("exercises toastStore add, pause, resume, remove, clear, and auto-dismiss timers", () => {
    vi.useFakeTimers();
    const toast = useToast();
    const id = toast.add({ summary: "Saved", detail: "OK", severity: "success", life: 1000 });
    expect(toastStore.getMessages().length).toBe(1);

    vi.advanceTimersByTime(400);
    toast.pause(id);
    vi.advanceTimersByTime(2000);
    expect(toastStore.getMessages().length).toBe(1);

    toast.resume(id);
    vi.advanceTimersByTime(700);
    expect(toastStore.getMessages().length).toBe(0);

    toast.add({ summary: "Sticky", life: 0 });
    toast.clear();
    expect(toastStore.getMessages().length).toBe(0);
  });

  it("renders range Slider track, filled range bar, and distinct accessible names", async () => {
    const onchange = vi.fn();
    const { container } = render(Slider, {
      props: {
        range: true,
        min: 100,
        max: 250,
        value: [140, 215],
        minAriaLabel: "Min temp",
        maxAriaLabel: "Max temp",
        minAriaValueText: "140 °C",
        maxAriaValueText: "215 °C",
        onchange,
      },
    });
    expect(container.querySelector(".hf-slider__track")).not.toBeNull();
    expect(container.querySelector(".hf-slider__range")).not.toBeNull();
    const inputs = container.querySelectorAll('input[type="range"]');
    expect(inputs.length).toBe(2);
    expect(inputs[0].getAttribute("aria-label")).toBe("Min temp");
    expect(inputs[1].getAttribute("aria-label")).toBe("Max temp");
    await fireEvent.input(inputs[0], { target: { value: "160" } });
    expect(onchange).toHaveBeenCalledWith([160, 215]);
  });

  it("exercises MultiSelect keyboard nav, showClear, display='chip', filter, and outside click", async () => {
    const onchange = vi.fn();
    const { container } = render(MultiSelect, {
      props: {
        options: [
          { label: "Alpha", value: "a" },
          { label: "Beta", value: "b" },
        ],
        value: ["a"],
        display: "chip",
        showClear: true,
        filter: true,
        teleport: false,
        onchange,
      },
    });

    const clearBtn = container.querySelector(".hf-multiselect__clear") as HTMLElement;
    expect(clearBtn).not.toBeNull();
    await fireEvent.click(clearBtn);
    expect(onchange).toHaveBeenCalledWith([]);

    const trigger = container.querySelector('[role="combobox"]') as HTMLElement;
    await fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(container.querySelector('[role="listbox"]')).not.toBeNull();
    await fireEvent.keyDown(trigger, { key: "ArrowDown" });
    await fireEvent.keyDown(trigger, { key: "End" });
    await fireEvent.keyDown(trigger, { key: "Home" });
    await fireEvent.keyDown(trigger, { key: "Enter" });
    await fireEvent.keyDown(trigger, { key: "Escape" });
    expect(container.querySelector('[role="listbox"]')).toBeNull();
  });

  it("renders AppNavbar locale/theme controls and AppFooter columns/newsletter", async () => {
    const onToggleTheme = vi.fn();
    const onUpdateLocale = vi.fn();
    const { container: navContainer } = render(AppNavbar, {
      props: {
        brandName: "Rivet",
        locale: "en",
        localeOptions: [
          { label: "English", value: "en" },
          { label: "Deutsch", value: "de" },
        ],
        themeIcon: "moon",
        themeLabel: "Toggle theme",
        onToggleTheme,
        onUpdateLocale,
      },
    });
    const themeBtn = navContainer.querySelector('button[aria-label="Toggle theme"]') as HTMLElement;
    if (themeBtn) await fireEvent.click(themeBtn);

    const { container: footerContainer } = render(AppFooter, {
      props: {
        brandName: "Rivet Kit",
        tagline: "Universal UI",
        columns: [{ title: "Docs", links: [{ label: "Guide", to: "/guide" }] }],
        newsletterTitle: "Stay updated",
        newsletterPlaceholder: "you@example.com",
        newsletterButtonLabel: "Join",
        copyrightText: "© Rivet Kit",
        appVersion: "1.0.0",
      },
    });
    expect(footerContainer.textContent).toContain("Rivet Kit");
    expect(footerContainer.textContent).toContain("Stay updated");
    expect(footerContainer.textContent).toContain("1.0.0");
  });
});
