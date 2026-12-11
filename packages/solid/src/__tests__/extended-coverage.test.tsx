import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@solidjs/testing-library";
import { AppFooter, AppNavbar, MultiSelect, Slider, toastStore, useToast } from "../index";

describe("SolidJS Extended Coverage (toastStore, Slider range, MultiSelect, AppNavbar, AppFooter)", () => {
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

  it("renders range Slider track, filled range bar, and distinct accessible names", () => {
    const onChange = vi.fn();
    const { container, unmount } = render(() => (
      <Slider
        range
        min={100}
        max={250}
        value={[140, 215]}
        minAriaLabel="Min temp"
        maxAriaLabel="Max temp"
        minAriaValueText="140 °C"
        maxAriaValueText="215 °C"
        onChange={onChange}
      />
    ));
    expect(container.querySelector(".hf-slider__track")).not.toBeNull();
    expect(container.querySelector(".hf-slider__range")).not.toBeNull();
    const inputs = container.querySelectorAll('input[type="range"]');
    expect(inputs.length).toBe(2);
    expect(inputs[0].getAttribute("aria-label")).toBe("Min temp");
    expect(inputs[1].getAttribute("aria-label")).toBe("Max temp");
    fireEvent.input(inputs[0], { target: { value: "160" } });
    expect(onChange).toHaveBeenCalledWith([160, 215]);
    unmount();
  });

  it("exercises MultiSelect keyboard nav, showClear, display='chip', filter, and Escape", () => {
    const onChange = vi.fn();
    const { container, unmount } = render(() => (
      <MultiSelect
        options={[
          { label: "Alpha", value: "a" },
          { label: "Beta", value: "b" },
        ]}
        value={["a"]}
        display="chip"
        showClear
        filter
        teleport={false}
        onChange={onChange}
      />
    ));

    const clearBtn = container.querySelector(".hf-multiselect__clear") as HTMLElement;
    fireEvent.click(clearBtn);
    expect(onChange).toHaveBeenCalledWith([]);

    const trigger = container.querySelector('[role="combobox"]') as HTMLElement;
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(container.querySelector('[role="listbox"]')).not.toBeNull();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.keyDown(trigger, { key: "End" });
    fireEvent.keyDown(trigger, { key: "Home" });
    fireEvent.keyDown(trigger, { key: "Enter" });
    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(container.querySelector('[role="listbox"]')).toBeNull();
    unmount();
  });

  it("renders AppNavbar and AppFooter enterprise props", () => {
    const { container, unmount } = render(() => (
      <div>
        <AppNavbar
          brandName="Rivet"
          locale="en"
          localeOptions={[{ label: "English", value: "en" }]}
          themeIcon="moon"
          themeLabel="Toggle theme"
        />
        <AppFooter
          brandName="Rivet Kit"
          tagline="Universal UI"
          columns={[
            { title: "Docs", links: [{ label: "Guide", to: "/guide", onSelect: () => {} }] },
          ]}
          newsletterTitle="Stay updated"
          newsletterPlaceholder="you@example.com"
          newsletterCta="Join"
          copyrightText="© Rivet Kit"
          appVersion="1.0.0"
        />
      </div>
    ));
    expect(container.textContent).toContain("Rivet Kit");
    expect(container.textContent).toContain("Stay updated");
    unmount();
  });
});
