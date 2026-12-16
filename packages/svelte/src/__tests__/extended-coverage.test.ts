import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/svelte";
import { createRawSnippet } from "svelte";
import {
  Accordion,
  AppFooter,
  AppNavbar,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Carousel,
  Checkbox,
  Chip,
  DataTable,
  DataView,
  Dialog,
  Divider,
  Drawer,
  Fieldset,
  HfIcon,
  Image,
  InputNumber,
  Knob,
  Menu,
  MultiSelect,
  Paginator,
  Panel,
  Password,
  ProgressBar,
  RadioButton,
  Rating,
  Select,
  Skeleton,
  Slider,
  StatsCard,
  Steps,
  Tabs,
  Textarea,
  Timeline,
  Toast,
  ToggleSwitch,
  Toolbar,
  toastStore,
  useToast,
} from "../index";
import { portal } from "../utils/portal";
import CompoundFixture from "./CompoundFixture.svelte";

const textSnippet = (text: string) =>
  createRawSnippet(() => ({
    render: () => `<span>${text}</span>`,
  }));

describe("Svelte 5 Extended Coverage", () => {
  beforeEach(() => {
    toastStore.clear();
  });

  afterEach(() => {
    toastStore.clear();
    vi.useRealTimers();
    document.body.style.overflow = "";
  });

  it("exercises toastStore add, pause, resume, remove, clear, and auto-dismiss timers", () => {
    vi.useFakeTimers();
    const toast = useToast();
    const id = toast.add({ summary: "Saved", detail: "OK", severity: "success", life: 1000 });
    expect(toastStore.getMessages().length).toBe(1);

    vi.advanceTimersByTime(400);
    toast.pause(id);
    toast.pause(99999);
    vi.advanceTimersByTime(2000);
    expect(toastStore.getMessages().length).toBe(1);

    toast.resume(id);
    toast.resume(99999);
    vi.advanceTimersByTime(700);
    expect(toastStore.getMessages().length).toBe(0);

    const id2 = toast.add({ summary: "Sticky", life: 0 });
    toast.remove(id2);
    expect(toastStore.getMessages().length).toBe(0);

    toast.add({ summary: "Another", life: 0 });
    toast.clear();
    expect(toastStore.getMessages().length).toBe(0);
  });

  it("covers Dialog teleport={true}, teleport={false}, Escape, backdrop, Tab trap, and snippets", async () => {
    const onhide = vi.fn();
    const { container, unmount } = render(Dialog, {
      props: {
        visible: true,
        id: "dlg-portal",
        header: "Portalled Dialog",
        footer: "Footer text",
        teleport: true,
        dismissableMask: true,
        closeOnEscape: true,
        onhide,
        children: textSnippet("Body content"),
      },
    });
    // Portalled to document.body, not inside container
    expect(container.querySelector(".hf-dialog")).toBeNull();
    const portalled = document.body.querySelector("#dlg-portal");
    expect(portalled).not.toBeNull();
    expect(portalled?.textContent).toContain("Footer text");

    // Tab trap
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));

    // Backdrop click
    const backdrop = portalled?.querySelector(".hf-dialog__backdrop") as HTMLElement;
    await fireEvent.click(backdrop);
    expect(onhide).toHaveBeenCalledTimes(1);
    unmount();

    // Inline (teleport: false) with snippet header/footer, Escape close
    const onhide2 = vi.fn();
    const { container: inlineContainer, unmount: unmount2 } = render(Dialog, {
      props: {
        visible: true,
        header: textSnippet("Custom Header"),
        footer: textSnippet("Custom Footer"),
        teleport: false,
        blockScroll: false,
        onhide: onhide2,
      },
    });
    expect(inlineContainer.querySelector(".hf-dialog")).not.toBeNull();
    expect(inlineContainer.textContent).toContain("Custom Header");
    expect(inlineContainer.textContent).toContain("Custom Footer");
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(onhide2).toHaveBeenCalledTimes(1);
    unmount2();

    // No header, closable only
    const { container: noHeaderContainer, unmount: unmount3 } = render(Dialog, {
      props: { visible: true, teleport: false, dismissableMask: false, closeOnEscape: false },
    });
    const mask = noHeaderContainer.querySelector(".hf-dialog__backdrop") as HTMLElement;
    await fireEvent.click(mask);
    expect(noHeaderContainer.querySelector(".hf-dialog")).not.toBeNull();
    unmount3();
  });

  it("covers Drawer teleport={true}, teleport={false}, Escape, backdrop, Tab trap, and snippets", async () => {
    const onhide = vi.fn();
    const { container, unmount } = render(Drawer, {
      props: {
        visible: true,
        id: "drw-portal",
        header: "Portalled Drawer",
        position: "right",
        teleport: true,
        onhide,
        children: textSnippet("Drawer body"),
      },
    });
    expect(container.querySelector(".hf-drawer")).toBeNull();
    const portalled = document.body.querySelector("#drw-portal");
    expect(portalled).not.toBeNull();
    expect(portalled?.className).toContain("hf-drawer--right");

    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));
    const backdrop = portalled?.querySelector(".hf-drawer__backdrop") as HTMLElement;
    await fireEvent.click(backdrop);
    expect(onhide).toHaveBeenCalledTimes(1);
    unmount();

    const onhide2 = vi.fn();
    const { container: inlineContainer, unmount: unmount2 } = render(Drawer, {
      props: {
        visible: true,
        header: textSnippet("Snippet Drawer"),
        position: "top",
        teleport: false,
        blockScroll: false,
        onhide: onhide2,
      },
    });
    expect(inlineContainer.querySelector(".hf-drawer--top")).not.toBeNull();
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(onhide2).toHaveBeenCalledTimes(1);
    unmount2();

    // No header
    const { unmount: unmount3 } = render(Drawer, {
      props: { visible: true, teleport: false, closable: true },
    });
    unmount3();
  });

  it("renders compound Accordion and Tabs sub-components", async () => {
    const { container } = render(CompoundFixture);
    // Compound Accordion
    const accHeaders = container.querySelectorAll(".hf-accordion-header");
    expect(accHeaders.length).toBeGreaterThanOrEqual(2);
    await fireEvent.click(accHeaders[0]);
    expect(container.textContent).toContain("Compound Accordion Body 1");
    await fireEvent.click(accHeaders[1]);
    expect(container.textContent).toContain("Compound Accordion Body 2");

    // Compound Tabs
    const tabBtns = container.querySelectorAll(".hf-tabs__tab");
    expect(tabBtns.length).toBeGreaterThanOrEqual(2);
    expect(container.textContent).toContain("Compound Tab Body 1");
    await fireEvent.click(tabBtns[1]);
    expect(container.textContent).toContain("Compound Tab Body 2");
  });

  it("covers Accordion single & multiple modes and Tabs keyboard navigation", async () => {
    const onvaluechange = vi.fn();
    const { container } = render(Accordion, {
      props: {
        multiple: true,
        value: ["1"],
        onvaluechange,
        items: [
          { value: "1", header: "H1", content: "C1" },
          { value: "2", header: "H2", content: "C2" },
          { value: "3", header: "H3", content: "C3", disabled: true },
        ],
      },
    });
    const btns = container.querySelectorAll(".hf-accordion-header");
    await fireEvent.click(btns[1]);
    expect(onvaluechange).toHaveBeenCalled();
    await fireEvent.click(btns[0]);
    expect(onvaluechange).toHaveBeenCalledTimes(2);

    const onTabChange = vi.fn();
    const { container: tabsEl } = render(Tabs, {
      props: {
        value: "t1",
        onvaluechange: onTabChange,
        items: [
          { value: "t1", label: "First", content: "P1" },
          { value: "t2", label: "Second", content: "P2" },
          { value: "t3", label: "Third", content: "P3", disabled: true },
        ],
      },
    });
    const tabBtns = tabsEl.querySelectorAll('[role="tab"]');
    await fireEvent.click(tabBtns[1]);
    expect(onTabChange).toHaveBeenCalledWith("t2");
    await fireEvent.click(tabBtns[2]);
    expect(onTabChange).toHaveBeenCalledTimes(1);
  });

  it("covers DataTable sorting directions, pagination, empty state, and loading state", async () => {
    const onsort = vi.fn();
    const onpage = vi.fn();
    const rows = Array.from({ length: 12 }, (_, i) => ({
      name: `Item ${String(i + 1).padStart(2, "0")}`,
      meta: { score: i * 10 },
    }));
    const { container } = render(DataTable, {
      props: {
        value: rows,
        columns: [
          { field: "name", header: "Name", sortable: true },
          { field: "meta.score", header: "Score", sortable: true },
        ],
        paginator: true,
        rows: 5,
        hoverable: true,
        onsort,
        onpagechange: onpage,
      },
    });
    const sortBtns = container.querySelectorAll(".hf-data-table__sort-btn");
    await fireEvent.click(sortBtns[0]);
    await fireEvent.click(sortBtns[0]);
    await fireEvent.click(sortBtns[0]);
    await fireEvent.click(sortBtns[1]);
    expect(onsort).toHaveBeenCalledTimes(4);

    const nextBtn = container.querySelector(".hf-paginator__next") as HTMLButtonElement;
    await fireEvent.click(nextBtn);
    expect(onpage).toHaveBeenCalled();

    const { container: emptyTable } = render(DataTable, {
      props: { value: [], columns: [{ field: "a", header: "A" }], emptyMessage: "Nothing here" },
    });
    expect(emptyTable.textContent).toContain("Nothing here");

    const { container: loadingTable } = render(DataTable, {
      props: { value: [], columns: [{ field: "a", header: "A" }], loading: true },
    });
    expect(loadingTable.querySelector(".hf-data-table")).not.toBeNull();
  });

  it("covers Menu links, disabled items, and keyboard activation", async () => {
    const cmd = vi.fn();
    const disabledCmd = vi.fn();
    const { container } = render(Menu, {
      props: {
        model: [
          { label: "Run", icon: "check", command: cmd },
          { label: "Docs", icon: "info", url: "/docs" },
          { label: "Disabled", disabled: true, command: disabledCmd },
          { separator: true },
        ],
      },
    });
    const items = container.querySelectorAll('[role="menuitem"]');
    await fireEvent.keyDown(items[0], { key: "Enter" });
    await fireEvent.keyDown(items[0], { key: " " });
    expect(cmd).toHaveBeenCalledTimes(2);
    await fireEvent.click(items[2]);
    expect(disabledCmd).not.toHaveBeenCalled();
    expect(container.querySelector('a[href="/docs"]')).not.toBeNull();
  });

  it("covers Paginator prev/next navigation and boundaries", async () => {
    const onpagechange = vi.fn();
    const { container } = render(Paginator, {
      props: { first: 0, rows: 10, totalRecords: 30, onpagechange },
    });
    const next = container.querySelector(".hf-paginator__next") as HTMLButtonElement;
    const prev = container.querySelector(".hf-paginator__prev") as HTMLButtonElement;
    await fireEvent.click(next);
    expect(onpagechange).toHaveBeenCalledWith({ first: 10, rows: 10, page: 1 });
    await fireEvent.click(prev);
    expect(onpagechange).toHaveBeenCalledWith({ first: 0, rows: 10, page: 0 });
  });

  it("covers Rating, Knob, Carousel, Steps, Timeline, DataView, Fieldset, Panel, Toolbar", async () => {
    const onRate = vi.fn();
    const { container: rateEl } = render(Rating, {
      props: { value: 2, stars: 5, onchange: onRate },
    });
    const stars = rateEl.querySelectorAll("button");
    await fireEvent.click(stars[3]);
    expect(onRate).toHaveBeenCalledWith(4);

    const { container: roRateEl } = render(Rating, { props: { value: 2, readonly: true } });
    expect(roRateEl.querySelector(".hf-rating-item--readonly")).not.toBeNull();

    const { container: knobEl } = render(Knob, {
      props: { value: 50, min: 0, max: 100 },
    });
    expect(knobEl.textContent).toContain("50");

    const { container: carEl } = render(Carousel, {
      props: { value: ["A", "B", "C"], numVisible: 1 },
    });
    const nextBtn = carEl.querySelector(".hf-carousel__next") as HTMLButtonElement;
    const prevBtn = carEl.querySelector(".hf-carousel__prev") as HTMLButtonElement;
    await fireEvent.click(nextBtn);
    await fireEvent.click(prevBtn);
    expect(prevBtn.disabled).toBe(true);

    const onSelectStep = vi.fn();
    const { container: stepsEl } = render(Steps, {
      props: {
        model: [{ label: "One" }, { label: "Two" }, { label: "Three", disabled: true }],
        activeIndex: 0,
        readonly: false,
        onselect: onSelectStep,
      },
    });
    const stepItems = stepsEl.querySelectorAll(".hf-steps__item");
    await fireEvent.click(stepItems[1]);
    expect(onSelectStep).toHaveBeenCalled();

    const { container: tlEl } = render(Timeline, {
      props: {
        layout: "horizontal",
        value: [
          { status: "Start", date: "10:00", content: "Init" },
          { status: "Done", date: "11:00", content: "Complete" },
        ],
      },
    });
    expect(tlEl.querySelector(".hf-timeline--horizontal")).not.toBeNull();
    expect(tlEl.querySelector(".hf-timeline__connector")).not.toBeNull();
    expect(tlEl.querySelector(".hf-timeline__desc")?.textContent).toBe("Init");

    const { container: dvEl } = render(DataView, {
      props: { value: [{ k: 1 }], layout: "list", children: textSnippet("Custom view") },
    });
    expect(dvEl.querySelector(".hf-dataview--list")).not.toBeNull();
    expect(dvEl.textContent).toContain("Custom view");

    const onFsToggle = vi.fn();
    const { container: fsEl } = render(Fieldset, {
      props: {
        legend: "Details",
        toggleable: true,
        ontoggle: onFsToggle,
        children: textSnippet("Inner"),
      },
    });
    await fireEvent.click(fsEl.querySelector(".hf-fieldset__legend") as HTMLElement);
    expect(onFsToggle).toHaveBeenCalledWith(true);

    const onPanelToggle = vi.fn();
    const { container: panelEl } = render(Panel, {
      props: {
        header: "Summary",
        toggleable: true,
        ontoggle: onPanelToggle,
        children: textSnippet("Body"),
      },
    });
    await fireEvent.click(panelEl.querySelector(".hf-panel__header") as HTMLElement);
    expect(onPanelToggle).toHaveBeenCalledWith(true);

    const { container: tbEl } = render(Toolbar, {
      props: {
        start: textSnippet("Start"),
        center: textSnippet("Center"),
        end: textSnippet("End"),
      },
    });
    expect(tbEl.textContent).toContain("Start");
  });

  it("covers Toast component store sync, hover pause/resume, and close button", async () => {
    const onclose = vi.fn();
    const { container } = render(Toast, { props: { onclose } });
    toastStore.add({ summary: "Alert", detail: "Check logs", severity: "warn", life: 0 });
    await vi.waitFor(() => {
      expect(container.querySelector(".hf-toast-item")).not.toBeNull();
    });
    const item = container.querySelector(".hf-toast-item") as HTMLElement;
    await fireEvent.mouseEnter(item);
    await fireEvent.mouseLeave(item);
    const closeBtn = container.querySelector(".hf-toast-close") as HTMLButtonElement;
    await fireEvent.click(closeBtn);
    expect(onclose).toHaveBeenCalledTimes(1);

    // Controlled messages prop
    const { container: c2 } = render(Toast, {
      props: { messages: [{ id: 7, severity: "info", summary: "Controlled" }] },
    });
    await fireEvent.click(c2.querySelector(".hf-toast-close") as HTMLButtonElement);
    expect(c2.querySelector(".hf-toast-item")).toBeNull();
  });

  it("covers form inputs: InputNumber, Password, Checkbox, RadioButton, ToggleSwitch, Select, Textarea", async () => {
    const onNum = vi.fn();
    const { container: numEl } = render(InputNumber, { props: { value: 5, onchange: onNum } });
    const numInput = numEl.querySelector("input") as HTMLInputElement;
    await fireEvent.input(numInput, { target: { value: "42" } });
    expect(onNum).toHaveBeenCalledWith(42);
    await fireEvent.input(numInput, { target: { value: "" } });
    expect(onNum).toHaveBeenCalledWith(undefined);

    const { container: pwEl } = render(Password, {
      props: { value: "abc", toggleMask: false },
    });
    expect(pwEl.querySelector(".hf-password__toggle")).toBeNull();

    const onCb = vi.fn();
    const { container: cbEl } = render(Checkbox, { props: { checked: false, onchange: onCb } });
    await fireEvent.click(cbEl.querySelector("input") as HTMLInputElement);
    expect(onCb).toHaveBeenCalled();

    const onRadio = vi.fn();
    const { container: radEl } = render(RadioButton, {
      props: { value: "a", checked: false, onchange: onRadio },
    });
    await fireEvent.change(radEl.querySelector("input") as HTMLInputElement);
    expect(onRadio).toHaveBeenCalledWith("a");

    const onSwitch = vi.fn();
    const { container: swEl } = render(ToggleSwitch, {
      props: { checked: false, disabled: true, onchange: onSwitch },
    });
    await fireEvent.click(swEl.querySelector("button") as HTMLButtonElement);
    expect(onSwitch).not.toHaveBeenCalled();

    const onSel = vi.fn();
    const { container: selEl } = render(Select, {
      props: {
        options: ["plain", { name: "Custom", id: "c1" }],
        optionLabel: "name",
        optionValue: "id",
        placeholder: "Choose...",
        size: "lg",
        invalid: true,
        onchange: onSel,
      },
    });
    const selectNode = selEl.querySelector("select") as HTMLSelectElement;
    await fireEvent.change(selectNode, { target: { value: "c1" } });
    expect(onSel).toHaveBeenCalledWith("c1");

    const { container: taEl } = render(Textarea, {
      props: { value: "hi", size: "sm" },
    });
    expect(taEl.querySelector(".hf-input--sm")).not.toBeNull();
    const { container: taElLg } = render(Textarea, {
      props: { value: "hi", size: "lg" },
    });
    expect(taElLg.querySelector(".hf-input--lg")).not.toBeNull();
  });

  it("covers Card, StatsCard, HfIcon, Avatar, Badge, Breadcrumb, Chip, Divider, Image, ProgressBar, Skeleton, Button", async () => {
    const { container: cardEl } = render(Card, {
      props: {
        title: textSnippet("Snippet Title"),
        subtitle: textSnippet("Snippet Sub"),
        footer: textSnippet("Ftr"),
        children: textSnippet("Cnt"),
      },
    });
    expect(cardEl.textContent).toContain("Snippet Title");
    expect(cardEl.textContent).toContain("Snippet Sub");
    expect(cardEl.textContent).toContain("Ftr");

    const onStatsClick = vi.fn();
    const { container: statsEl } = render(StatsCard, {
      props: {
        label: "CPU",
        value: "42%",
        delta: "+2%",
        icon: "check",
        interactive: true,
        onclick: onStatsClick,
      },
    });
    const statsBtn = statsEl.querySelector(".hf-stats-card") as HTMLElement;
    await fireEvent.click(statsBtn);
    await fireEvent.keyDown(statsBtn, { key: "Enter" });
    expect(onStatsClick).toHaveBeenCalled();

    // HfIcon with various element types (circle, rect, line, polyline, polygon, unknown fallback)
    for (const name of ["info", "alertCircle", "calendar", "settings", "nonexistent-icon"]) {
      const { container: ic } = render(HfIcon, { props: { name, label: "Icon" } });
      expect(ic.querySelector("svg")).not.toBeNull();
    }

    const { container: avEl } = render(Avatar, {
      props: { image: "/a.png", label: "A", icon: "user" },
    });
    expect(avEl.querySelector("img")).not.toBeNull();

    render(Badge, { props: { value: 5, size: "large", severity: "danger" } });
    const onBc = vi.fn();
    const { container: bcEl } = render(Breadcrumb, {
      props: { model: [{ label: "ClickMe", command: onBc }] },
    });
    const bcBtn = bcEl.querySelector("button, a") as HTMLElement | null;
    if (bcBtn) await fireEvent.click(bcBtn);

    render(Chip, { props: { label: "Tag", image: "/i.png" } });
    render(Divider, {
      props: { layout: "vertical", align: "center", children: textSnippet("OR") },
    });
    const { container: imgEl } = render(Image, { props: { src: "/x.png", preview: true } });
    await fireEvent.click(imgEl.querySelector(".hf-image__img") as HTMLElement);
    const mask = imgEl.querySelector(".hf-image__preview-mask") as HTMLElement;
    if (mask) await fireEvent.click(mask);

    render(ProgressBar, { props: { mode: "indeterminate" } });
    render(Skeleton, { props: { width: "100px", height: "20px", borderRadius: "4px" } });
    render(Button, { props: { label: "Loading", loading: true, iconPos: "right", icon: "check" } });
  });

  it("renders range Slider track, filled range bar, and single Slider input", async () => {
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
    await fireEvent.input(inputs[0], { target: { value: "160" } });
    expect(onchange).toHaveBeenCalledWith([160, 215]);
    await fireEvent.input(inputs[1], { target: { value: "230" } });
    expect(onchange).toHaveBeenCalledWith([160, 230]);

    const onSingle = vi.fn();
    const { container: singleEl } = render(Slider, {
      props: { value: 25, min: 0, max: 100, onchange: onSingle },
    });
    await fireEvent.input(singleEl.querySelector('input[type="range"]') as HTMLInputElement, {
      target: { value: "50" },
    });
    expect(onSingle).toHaveBeenCalledWith(50);
  });

  it("exercises MultiSelect keyboard nav, showClear, display='chip', filter, and outside click", async () => {
    const onchange = vi.fn();
    const { container } = render(MultiSelect, {
      props: {
        options: [{ label: "Alpha", value: "a" }, { label: "Beta", value: "b" }, "Gamma"],
        value: ["a"],
        display: "chip",
        showClear: true,
        filter: true,
        teleport: false,
        onchange,
      },
    });

    const chipRm = container.querySelector(".hf-chip__remove") as HTMLElement;
    await fireEvent.click(chipRm);
    expect(onchange).toHaveBeenCalledWith([]);

    const trigger = container.querySelector('[role="combobox"]') as HTMLElement;
    await fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(container.querySelector('[role="listbox"]')).not.toBeNull();
    const filterInput = container.querySelector(".hf-multiselect__filter") as HTMLInputElement;
    await fireEvent.input(filterInput, { target: { value: "zzz" } });
    expect(container.querySelector(".hf-multiselect__empty")).not.toBeNull();
    await fireEvent.input(filterInput, { target: { value: "" } });

    await fireEvent.keyDown(trigger, { key: "ArrowUp" });
    await fireEvent.keyDown(trigger, { key: "End" });
    await fireEvent.keyDown(trigger, { key: "Home" });
    await fireEvent.keyDown(trigger, { key: "Enter" });
    const opt = container.querySelector('[role="option"]') as HTMLElement;
    await fireEvent.mouseEnter(opt);
    await fireEvent.click(opt);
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
    const localeSel = navContainer.querySelector("select") as HTMLSelectElement | null;
    if (localeSel) await fireEvent.change(localeSel, { target: { value: "de" } });

    const onSubmitNewsletter = vi.fn((e: SubmitEvent) => e.preventDefault());
    const onUpdateNewsletterEmail = vi.fn();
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
        onUpdateNewsletterEmail,
        onSubmitNewsletter,
      },
    });
    expect(footerContainer.textContent).toContain("Rivet Kit");
    expect(footerContainer.textContent).toContain("Stay updated");
    expect(footerContainer.textContent).toContain("1.0.0");
    const emailInput = footerContainer.querySelector(
      'input[type="email"]',
    ) as HTMLInputElement | null;
    if (emailInput) await fireEvent.input(emailInput, { target: { value: "a@b.com" } });
    const form = footerContainer.querySelector("form");
    if (form) await fireEvent.submit(form);
  });

  it("covers portal update/destroy, HfIcon element shapes, and extra component branches", async () => {
    const parent = document.createElement("div");
    const child = document.createElement("span");
    parent.appendChild(child);
    document.body.appendChild(parent);
    const action = portal(child, true);
    expect(child.parentNode).toBe(document.body);
    action.update(false);
    expect(child.parentNode).toBe(parent);
    action.update(true);
    expect(child.parentNode).toBe(document.body);
    action.destroy();
    parent.remove();

    for (const name of [
      "plus",
      "minus",
      "arrowLeft",
      "arrowRight",
      "chevronUp",
      "chevronLeft",
      "chevronRight",
      "star",
      "trash",
      "edit",
      "externalLink",
      "menu",
      "home",
      "lock",
      "eye",
    ]) {
      render(HfIcon, { props: { name, size: "20px" } });
    }

    render(StatsCard, { props: { label: "Disk", value: "80%", color: "amber", highlight: false } });
    render(StatsCard, { props: { label: "Net", value: "1Gb", color: "red", highlight: true } });
    render(Badge, { props: { value: "New", severity: "warn", size: "small" } });
    render(Badge, { props: { value: "Ok", severity: "info" } });
    render(Avatar, { props: { icon: "user", shape: "square", size: "xlarge" } });
    render(DataTable, {
      props: {
        value: [{ id: 1, title: "AutoCol" }],
      },
    });
    render(AppNavbar, {
      props: {
        brandName: "Brand",
        homeTo: "/home",
        links: textSnippet("NavLinks"),
        actions: textSnippet("Actions"),
      },
    });
    render(MultiSelect, {
      props: {
        options: [
          { label: "A", value: "a" },
          { label: "B", value: "b" },
          { label: "C", value: "c" },
          { label: "D", value: "d" },
        ],
        value: ["a", "b", "c", "d"],
        maxSelectedLabels: 2,
        selectedItemsLabel: "{0} chosen",
        disabled: true,
        invalid: true,
      },
    });
  });
});
