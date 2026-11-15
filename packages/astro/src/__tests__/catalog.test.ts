import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, it, expect, beforeAll } from "vitest";
import Accordion from "../components/Accordion.astro";
import Breadcrumb from "../components/Breadcrumb.astro";
import Carousel from "../components/Carousel.astro";
import Chip from "../components/Chip.astro";
import Column from "../components/Column.astro";
import DataTable from "../components/DataTable.astro";
import DataView from "../components/DataView.astro";
import Divider from "../components/Divider.astro";
import Drawer from "../components/Drawer.astro";
import Fieldset from "../components/Fieldset.astro";
import FloatLabel from "../components/FloatLabel.astro";
import Image from "../components/Image.astro";
import InlineMessage from "../components/InlineMessage.astro";
import InputNumber from "../components/InputNumber.astro";
import Knob from "../components/Knob.astro";
import Menu from "../components/Menu.astro";
import Message from "../components/Message.astro";
import MultiSelect from "../components/MultiSelect.astro";
import Paginator from "../components/Paginator.astro";
import Panel from "../components/Panel.astro";
import Password from "../components/Password.astro";
import PremiumBadge from "../components/PremiumBadge.astro";
import ProgressBar from "../components/ProgressBar.astro";
import ProgressSpinner from "../components/ProgressSpinner.astro";
import RadioButton from "../components/RadioButton.astro";
import Rating from "../components/Rating.astro";
import Select from "../components/Select.astro";
import Skeleton from "../components/Skeleton.astro";
import Slider from "../components/Slider.astro";
import Steps from "../components/Steps.astro";
import Tabs from "../components/Tabs.astro";
import Textarea from "../components/Textarea.astro";
import Timeline from "../components/Timeline.astro";
import Toast from "../components/Toast.astro";
import Toolbar from "../components/Toolbar.astro";
import AppNavbar from "../components/AppNavbar.astro";
import Dialog from "../components/Dialog.astro";

describe("Astro SSR Full Component Catalog", () => {
  let container: AstroContainer;

  beforeAll(async () => {
    container = await AstroContainer.create();
  });

  it("renders Accordion, Breadcrumb, Carousel, and Chip", async () => {
    const acc = await container.renderToString(Accordion, {
      props: {
        value: "1",
        items: [{ value: "1", header: "FAQ 1", content: "Answer 1" }],
      },
    });
    expect(acc).toContain("hf-accordion");
    expect(acc).toContain("Answer 1");

    const bc = await container.renderToString(Breadcrumb, {
      props: {
        home: { label: "Home", url: "/" },
        model: [{ label: "Components", url: "/components" }],
      },
    });
    expect(bc).toContain("hf-breadcrumb");
    expect(bc).toContain("Components");

    const car = await container.renderToString(Carousel, {
      props: { value: ["Item 1", "Item 2"] },
    });
    expect(car).toContain("hf-carousel");
    expect(car).toContain("Item 1");

    const chip = await container.renderToString(Chip, {
      props: { label: "SSR Ready", icon: "check", removable: true },
    });
    expect(chip).toContain("hf-chip--removable");
    expect(chip).toContain("SSR Ready");
  });

  it("renders Column, DataTable, DataView, Divider, and Drawer", async () => {
    const col = await container.renderToString(Column, {
      props: { header: "Host" },
    });
    expect(col).toContain("hf-column");
    expect(col).toContain("Host");

    const dt = await container.renderToString(DataTable, {
      props: {
        value: [{ host: "us-east-1", status: "Ready" }],
        stripedRows: true,
        paginator: true,
      },
    });
    expect(dt).toContain("hf-data-table--striped");
    expect(dt).toContain("us-east-1");

    const dv = await container.renderToString(DataView, {
      props: { value: ["Card 1"], layout: "grid" },
    });
    expect(dv).toContain("hf-dataview--grid");

    const div = await container.renderToString(Divider, {
      props: { type: "dotted", label: "OR" },
    });
    expect(div).toContain("hf-divider--dotted");
    expect(div).toContain("OR");

    const drw = await container.renderToString(Drawer, {
      props: { visible: true, position: "right", header: "Settings" },
      slots: { default: "Drawer body" },
    });
    expect(drw).toContain("hf-drawer--right");
    expect(drw).toContain("Settings");
    expect(drw).toContain("Drawer body");
  });

  it("renders Fieldset, FloatLabel, Image, InlineMessage, InputNumber, and Knob", async () => {
    const fs = await container.renderToString(Fieldset, {
      props: { legend: "Cluster Info", toggleable: true },
      slots: { default: "Details" },
    });
    expect(fs).toContain("hf-fieldset--toggleable");
    expect(fs).toContain("Cluster Info");

    const fl = await container.renderToString(FloatLabel, {
      slots: { default: "<input />" },
    });
    expect(fl).toContain("hf-floatlabel");

    const img = await container.renderToString(Image, {
      props: { src: "/hero.jpg", alt: "Hero", preview: true },
    });
    expect(img).toContain("hf-image--previewable");

    const im = await container.renderToString(InlineMessage, {
      props: { severity: "success", text: "Validated" },
    });
    expect(im).toContain("hf-inline-message--success");
    expect(im).toContain("Validated");

    const inum = await container.renderToString(InputNumber, {
      props: { value: 42, min: 0, max: 100 },
    });
    expect(inum).toContain("hf-input--number");
    expect(inum).toContain('value="42"');

    const knob = await container.renderToString(Knob, {
      props: { value: 80 },
    });
    expect(knob).toContain("hf-knob__value");
    expect(knob).toContain("80");
  });

  it("renders Menu, Message, MultiSelect, Paginator, Panel, and Password", async () => {
    const menu = await container.renderToString(Menu, {
      props: { model: [{ label: "Profile", icon: "user" }, { separator: true }] },
    });
    expect(menu).toContain("hf-menu-item");
    expect(menu).toContain("Profile");

    const msg = await container.renderToString(Message, {
      props: { severity: "warn", text: "Disk almost full" },
    });
    expect(msg).toContain("hf-message--warn");

    const ms = await container.renderToString(MultiSelect, {
      props: {
        options: [{ label: "Astro", value: "astro" }],
        value: ["astro"],
      },
    });
    expect(ms).toContain("hf-multiselect");
    expect(ms).toContain("Astro");

    const pag = await container.renderToString(Paginator, {
      props: { first: 10, rows: 10, totalRecords: 50 },
    });
    expect(pag).toContain("Page 2 of 5");

    const panel = await container.renderToString(Panel, {
      props: { header: "Overview", toggleable: true },
      slots: { default: "Panel body" },
    });
    expect(panel).toContain("hf-panel--toggleable");
    expect(panel).toContain("Overview");

    const pw = await container.renderToString(Password, {
      props: { value: "topsecret", toggleMask: true },
    });
    expect(pw).toContain("hf-password__input");
    expect(pw).toContain("hf-password__toggle");
  });

  it("renders PremiumBadge, ProgressBar, ProgressSpinner, RadioButton, Rating, Select, Skeleton, and Slider", async () => {
    const pb = await container.renderToString(PremiumBadge, {
      props: { isPremium: true, label: "Pro" },
    });
    expect(pb).toContain("hf-premium-badge");
    expect(pb).toContain("Pro");

    const bar = await container.renderToString(ProgressBar, {
      props: { value: 60, showValue: true },
    });
    expect(bar).toContain("hf-progressbar__value");
    expect(bar).toContain("60%");

    const spin = await container.renderToString(ProgressSpinner, {
      props: { size: 28 },
    });
    expect(spin).toContain("hf-progressspinner");

    const radio = await container.renderToString(RadioButton, {
      props: { value: "a", checked: true },
    });
    expect(radio).toContain("hf-radio");
    expect(radio).toContain("checked");

    const rating = await container.renderToString(Rating, {
      props: { value: 4, stars: 5 },
    });
    expect(rating).toContain("hf-rating-item--active");

    const sel = await container.renderToString(Select, {
      props: {
        options: [{ label: "Option 1", value: "1" }],
        value: "1",
        size: "sm",
      },
    });
    expect(sel).toContain("hf-select");
    expect(sel).toContain("Option 1");

    const skel = await container.renderToString(Skeleton, {
      props: { shape: "circle", size: "2rem" },
    });
    expect(skel).toContain("hf-skeleton--circle");

    const slider = await container.renderToString(Slider, {
      props: { value: 25 },
    });
    expect(slider).toContain("hf-slider");
  });

  it("renders Steps, Tabs, Textarea, Timeline, Toast, Toolbar, Dialog aria-labelledby, and AppNavbar links", async () => {
    const steps = await container.renderToString(Steps, {
      props: { model: [{ label: "Step 1" }, { label: "Step 2" }], activeIndex: 1 },
    });
    expect(steps).toContain("hf-steps__item--completed");
    expect(steps).toContain("hf-steps__item--active");

    const tabs = await container.renderToString(Tabs, {
      props: {
        value: "tab1",
        items: [{ value: "tab1", label: "Overview", content: "Tab 1 Content" }],
      },
    });
    expect(tabs).toContain("hf-tabs__tab--active");
    expect(tabs).toContain("Tab 1 Content");

    const ta = await container.renderToString(Textarea, {
      props: { value: "Initial text", invalid: true },
    });
    expect(ta).toContain("hf-textarea");
    expect(ta).toContain("Initial text");

    const tl = await container.renderToString(Timeline, {
      props: { value: [{ status: "Deployed", date: "12:00" }] },
    });
    expect(tl).toContain("hf-timeline__status");
    expect(tl).toContain("Deployed");

    const toast = await container.renderToString(Toast, {
      props: { messages: [{ id: 1, severity: "info", summary: "Note", detail: "Hello" }] },
    });
    expect(toast).toContain("hf-toast-container");
    expect(toast).toContain("Note");

    const tb = await container.renderToString(Toolbar, {
      slots: { start: "Left", center: "Center", end: "Right" },
    });
    expect(tb).toContain("hf-toolbar__center");

    const dlg = await container.renderToString(Dialog, {
      props: { id: "my-dlg", visible: true, header: "Confirm Action" },
    });
    expect(dlg).toContain('aria-labelledby="my-dlg-title"');
    expect(dlg).toContain('id="my-dlg-title"');

    const nav = await container.renderToString(AppNavbar, {
      props: {
        brandName: "Rivet",
        logoSrc: "/logo.svg",
        links: [{ label: "Home", href: "/", active: true }],
      },
    });
    expect(nav).toContain("hf-navbar__brand-img");
    expect(nav).toContain("hf-navbar__link--active");
  });
});
