import { render, fireEvent } from "@testing-library/svelte";
import { describe, it, expect, vi } from "vitest";
import Accordion from "../components/Accordion.svelte";
import Breadcrumb from "../components/Breadcrumb.svelte";
import Carousel from "../components/Carousel.svelte";
import Chip from "../components/Chip.svelte";
import Column from "../components/Column.svelte";
import DataTable from "../components/DataTable.svelte";
import DataView from "../components/DataView.svelte";
import Divider from "../components/Divider.svelte";
import Fieldset from "../components/Fieldset.svelte";
import FloatLabel from "../components/FloatLabel.svelte";
import Image from "../components/Image.svelte";
import InlineMessage from "../components/InlineMessage.svelte";
import InputNumber from "../components/InputNumber.svelte";
import Knob from "../components/Knob.svelte";
import Menu from "../components/Menu.svelte";
import Message from "../components/Message.svelte";
import MultiSelect from "../components/MultiSelect.svelte";
import Paginator from "../components/Paginator.svelte";
import Panel from "../components/Panel.svelte";
import Password from "../components/Password.svelte";
import PremiumBadge from "../components/PremiumBadge.svelte";
import ProgressBar from "../components/ProgressBar.svelte";
import ProgressSpinner from "../components/ProgressSpinner.svelte";
import RadioButton from "../components/RadioButton.svelte";
import Rating from "../components/Rating.svelte";
import Select from "../components/Select.svelte";
import Skeleton from "../components/Skeleton.svelte";
import Slider from "../components/Slider.svelte";
import Steps from "../components/Steps.svelte";
import Tabs from "../components/Tabs.svelte";
import Textarea from "../components/Textarea.svelte";
import Timeline from "../components/Timeline.svelte";
import Toast from "../components/Toast.svelte";
import Toolbar from "../components/Toolbar.svelte";
import AppNavbar from "../components/AppNavbar.svelte";

describe("Svelte 5 Full Component Catalog", () => {
  it("renders Accordion with items and toggles panel", async () => {
    const { container } = render(Accordion, {
      props: {
        items: [
          { value: "1", header: "Section 1", content: "Content 1" },
          { value: "2", header: "Section 2", content: "Content 2" },
        ],
      },
    });
    expect(container.querySelector(".hf-accordion")).not.toBeNull();
    const btn = container.querySelector(".hf-accordion-header") as HTMLButtonElement;
    expect(btn.textContent).toContain("Section 1");
    await fireEvent.click(btn);
    expect(container.querySelector(".hf-accordion-content")?.textContent).toContain("Content 1");
  });

  it("renders Breadcrumb with home and model items", () => {
    const { container } = render(Breadcrumb, {
      props: {
        home: { label: "Home", url: "/" },
        model: [{ label: "Docs", url: "/docs" }, { label: "Svelte" }],
      },
    });
    expect(container.querySelector(".hf-breadcrumb")).not.toBeNull();
    expect(container.querySelectorAll(".hf-breadcrumb__item").length).toBe(3);
  });

  it("renders Carousel and navigates next/prev", async () => {
    const { container } = render(Carousel, {
      props: { value: ["Slide 1", "Slide 2"], numVisible: 1 },
    });
    expect(container.querySelector(".hf-carousel")).not.toBeNull();
    const nextBtn = container.querySelector(".hf-carousel__next") as HTMLButtonElement;
    expect(nextBtn.disabled).toBe(false);
    await fireEvent.click(nextBtn);
    expect(nextBtn.disabled).toBe(true);
  });

  it("renders Chip with icon and removable button", async () => {
    const onremove = vi.fn();
    const { container } = render(Chip, {
      props: { label: "Svelte 5", icon: "check", removable: true, onremove },
    });
    expect(container.querySelector(".hf-chip__label")?.textContent).toBe("Svelte 5");
    const rmBtn = container.querySelector(".hf-chip__remove") as HTMLButtonElement;
    await fireEvent.click(rmBtn);
    expect(onremove).toHaveBeenCalledTimes(1);
  });

  it("renders Column and DataTable with sorting and pagination", async () => {
    const { container: colContainer } = render(Column, {
      props: { header: "Name", field: "name" },
    });
    expect(colContainer.querySelector(".hf-column")?.textContent).toBe("Name");

    const { container } = render(DataTable, {
      props: {
        value: [
          { name: "Beta", count: 2 },
          { name: "Alpha", count: 1 },
        ],
        columns: [
          { field: "name", header: "Name", sortable: true },
          { field: "count", header: "Count" },
        ],
        stripedRows: true,
        paginator: true,
        rows: 5,
      },
    });
    expect(container.querySelector(".hf-data-table--striped")).not.toBeNull();
    const sortBtn = container.querySelector(".hf-data-table__sort-btn") as HTMLElement;
    await fireEvent.click(sortBtn);
    const firstCell = container.querySelector("tbody tr td");
    expect(firstCell?.textContent).toBe("Alpha");
  });

  it("renders DataView in grid and list layouts", () => {
    const { container } = render(DataView, {
      props: { value: ["Item A", "Item B"], layout: "grid" },
    });
    expect(container.querySelector(".hf-dataview--grid")).not.toBeNull();
    expect(container.querySelectorAll(".hf-dataview__item").length).toBe(2);
  });

  it("renders Divider, Fieldset, FloatLabel, and Image", async () => {
    const { container: divContainer } = render(Divider, {
      props: { layout: "horizontal", type: "dashed" },
    });
    expect(divContainer.querySelector(".hf-divider--dashed")).not.toBeNull();

    const { container: fsContainer } = render(Fieldset, {
      props: { legend: "Advanced", toggleable: true },
    });
    const legend = fsContainer.querySelector(".hf-fieldset__legend") as HTMLElement;
    expect(legend.textContent).toContain("Advanced");
    await fireEvent.click(legend);
    expect(fsContainer.querySelector(".hf-fieldset__content")).toBeNull();

    const { container: flContainer } = render(FloatLabel, {});
    expect(flContainer.querySelector(".hf-floatlabel")).not.toBeNull();

    const { container: imgContainer } = render(Image, {
      props: { src: "/test.png", alt: "Preview", preview: true },
    });
    const img = imgContainer.querySelector(".hf-image__img") as HTMLElement;
    await fireEvent.click(img);
    expect(imgContainer.querySelector(".hf-image__preview-mask")).not.toBeNull();
  });

  it("renders InlineMessage, Message, InputNumber, and Knob", async () => {
    const { container: imContainer } = render(InlineMessage, {
      props: { severity: "warn", text: "Warning inline" },
    });
    expect(imContainer.querySelector(".hf-inline-message--warn")?.textContent).toContain(
      "Warning inline",
    );

    const { container: msgContainer } = render(Message, {
      props: { severity: "error", text: "Error alert" },
    });
    expect(msgContainer.querySelector(".hf-message--error")?.textContent).toContain("Error alert");

    const onchange = vi.fn();
    const { container: numContainer } = render(InputNumber, {
      props: { value: 10, min: 0, max: 100, onchange },
    });
    const input = numContainer.querySelector("input") as HTMLInputElement;
    expect(input.value).toBe("10");

    const { container: knobContainer } = render(Knob, {
      props: { value: 65, size: 80 },
    });
    expect(knobContainer.querySelector(".hf-knob__value")?.textContent).toBe("65");
  });

  it("renders Menu, MultiSelect, Paginator, and Panel", async () => {
    const cmd = vi.fn();
    const { container: menuContainer } = render(Menu, {
      props: {
        model: [{ label: "Settings", icon: "settings", command: cmd }, { separator: true }],
      },
    });
    const item = menuContainer.querySelector(".hf-menu-item") as HTMLElement;
    await fireEvent.click(item);
    expect(cmd).toHaveBeenCalledTimes(1);

    const { container: msContainer } = render(MultiSelect, {
      props: {
        options: [
          { label: "Svelte", value: "svelte" },
          { label: "Solid", value: "solid" },
        ],
        value: ["svelte"],
      },
    });
    const trigger = msContainer.querySelector(".hf-multiselect__trigger") as HTMLElement;
    expect(trigger.textContent).toContain("Svelte");
    await fireEvent.click(trigger);
    expect(document.body.querySelector(".hf-multiselect__panel")).not.toBeNull();

    const { container: pagContainer } = render(Paginator, {
      props: { first: 0, rows: 10, totalRecords: 30 },
    });
    expect(pagContainer.querySelector(".hf-paginator__current")?.textContent).toContain(
      "Page 1 of 3",
    );

    const { container: panelContainer } = render(Panel, {
      props: { header: "Metrics", toggleable: true },
    });
    expect(panelContainer.querySelector(".hf-panel__header")?.textContent).toContain("Metrics");
  });

  it("renders Password, PremiumBadge, ProgressBar, and ProgressSpinner", async () => {
    const { container: pwContainer } = render(Password, {
      props: { value: "secret", toggleMask: true },
    });
    const pwInput = pwContainer.querySelector("input") as HTMLInputElement;
    expect(pwInput.type).toBe("password");
    const toggleBtn = pwContainer.querySelector(".hf-password__toggle") as HTMLButtonElement;
    await fireEvent.click(toggleBtn);
    expect(pwInput.type).toBe("text");

    const { container: pbContainer } = render(PremiumBadge, {
      props: { isPremium: true, label: "Enterprise" },
    });
    expect(pbContainer.querySelector(".hf-premium-badge__label")?.textContent).toBe("Enterprise");

    const { container: barContainer } = render(ProgressBar, {
      props: { value: 75, showValue: true },
    });
    expect(barContainer.querySelector(".hf-progressbar__label")?.textContent).toBe("75%");

    const { container: spinContainer } = render(ProgressSpinner, {
      props: { size: 40 },
    });
    expect(spinContainer.querySelector(".hf-progressspinner")).not.toBeNull();
  });

  it("renders RadioButton, Rating, Select, Skeleton, and Slider", async () => {
    const { container: radioContainer } = render(RadioButton, {
      props: { value: "opt1", checked: true },
    });
    expect((radioContainer.querySelector("input") as HTMLInputElement).checked).toBe(true);

    const { container: rateContainer } = render(Rating, {
      props: { value: 3, stars: 5 },
    });
    expect(rateContainer.querySelectorAll(".hf-rating-item--active").length).toBe(3);

    const { container: selContainer } = render(Select, {
      props: {
        options: [{ label: "Production", value: "prod" }],
        value: "prod",
        size: "sm",
      },
    });
    expect(selContainer.querySelector(".hf-select")).not.toBeNull();

    const { container: skelContainer } = render(Skeleton, {
      props: { shape: "circle", size: "3rem" },
    });
    expect(skelContainer.querySelector(".hf-skeleton--circle")).not.toBeNull();

    const { container: sliderContainer } = render(Slider, {
      props: { value: 50, min: 0, max: 100 },
    });
    expect(sliderContainer.querySelector(".hf-slider")).not.toBeNull();
  });

  it("renders Steps, Tabs, Textarea, Timeline, Toast, Toolbar, and AppNavbar links", async () => {
    const { container: stepsContainer } = render(Steps, {
      props: { model: [{ label: "Build" }, { label: "Deploy" }], activeIndex: 1 },
    });
    expect(stepsContainer.querySelector(".hf-steps__item--completed")).not.toBeNull();
    expect(stepsContainer.querySelector(".hf-steps__item--active")).not.toBeNull();

    const { container: tabsContainer } = render(Tabs, {
      props: {
        items: [
          { value: "t1", label: "Tab 1", content: "Panel 1" },
          { value: "t2", label: "Tab 2", content: "Panel 2" },
        ],
      },
    });
    expect(tabsContainer.querySelector(".hf-tabs__panel")?.textContent).toContain("Panel 1");
    const secondTab = tabsContainer.querySelectorAll(".hf-tabs__tab")[1] as HTMLButtonElement;
    await fireEvent.click(secondTab);
    expect(tabsContainer.querySelector(".hf-tabs__panel")?.textContent).toContain("Panel 2");

    const { container: taContainer } = render(Textarea, {
      props: { value: "Notes", rows: 4, invalid: true },
    });
    expect(taContainer.querySelector(".hf-textarea")).not.toBeNull();

    const { container: tlContainer } = render(Timeline, {
      props: { value: [{ status: "Created", date: "Today" }] },
    });
    expect(tlContainer.querySelector(".hf-timeline__status")?.textContent).toBe("Created");

    const { container: toastContainer } = render(Toast, {
      props: {
        messages: [{ id: 1, severity: "success", summary: "Saved", detail: "All good" }],
      },
    });
    expect(toastContainer.querySelector(".hf-toast-title")?.textContent).toBe("Saved");

    const { container: tbContainer } = render(Toolbar, {});
    expect(tbContainer.querySelector(".hf-toolbar")).not.toBeNull();

    const { container: navContainer } = render(AppNavbar, {
      props: {
        brandName: "Rivet",
        logoSrc: "/logo.svg",
        links: [{ label: "Docs", href: "/docs", active: true }],
      },
    });
    expect(navContainer.querySelector(".hf-navbar__link--active")?.textContent).toBe("Docs");
  });
});
