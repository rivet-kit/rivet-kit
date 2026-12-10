import { describe, it, expect, vi } from "vitest";
import { render, fireEvent } from "@solidjs/testing-library";
import { Accordion } from "../components/Accordion";
import { Breadcrumb } from "../components/Breadcrumb";
import { Carousel } from "../components/Carousel";
import { Chip } from "../components/Chip";
import { Column } from "../components/Column";
import { DataTable } from "../components/DataTable";
import { DataView } from "../components/DataView";
import { Divider } from "../components/Divider";
import { Fieldset } from "../components/Fieldset";
import { FloatLabel } from "../components/FloatLabel";
import { Image } from "../components/Image";
import { InlineMessage } from "../components/InlineMessage";
import { InputNumber } from "../components/InputNumber";
import { Knob } from "../components/Knob";
import { Menu } from "../components/Menu";
import { Message } from "../components/Message";
import { MultiSelect } from "../components/MultiSelect";
import { Paginator } from "../components/Paginator";
import { Panel } from "../components/Panel";
import { Password } from "../components/Password";
import { PremiumBadge } from "../components/PremiumBadge";
import { ProgressBar } from "../components/ProgressBar";
import { ProgressSpinner } from "../components/ProgressSpinner";
import { RadioButton } from "../components/RadioButton";
import { Rating } from "../components/Rating";
import { Select } from "../components/Select";
import { Skeleton } from "../components/Skeleton";
import { Slider } from "../components/Slider";
import { Steps } from "../components/Steps";
import { Tabs } from "../components/Tabs";
import { Textarea } from "../components/Textarea";
import { Timeline } from "../components/Timeline";
import { Toast } from "../components/Toast";
import { Toolbar } from "../components/Toolbar";
import { AppNavbar } from "../components/AppNavbar";
import { StatsCard } from "../components/StatsCard";

describe("SolidJS Full Component Catalog", () => {
  it("renders Accordion with items and toggles panel", () => {
    const { container, unmount } = render(() => (
      <Accordion
        items={[
          { value: "1", header: "Header 1", content: "Body 1" },
          { value: "2", header: "Header 2", content: "Body 2" },
        ]}
      />
    ));
    const btn = container.querySelector(".hf-accordion-header") as HTMLButtonElement;
    expect(btn.textContent).toContain("Header 1");
    fireEvent.click(btn);
    expect(container.querySelector(".hf-accordion-content")?.textContent).toBe("Body 1");
    unmount();
  });

  it("renders Breadcrumb, Carousel, and Chip", () => {
    const onRemove = vi.fn();
    const { container, unmount } = render(() => (
      <div>
        <Breadcrumb
          home={{ label: "Home", url: "/" }}
          model={[{ label: "Library", url: "/lib" }, { label: "Solid" }]}
        />
        <Carousel value={["A", "B"]} numVisible={1} />
        <Chip label="SolidJS" icon="check" removable onRemove={onRemove} />
      </div>
    ));
    expect(container.querySelectorAll(".hf-breadcrumb__item").length).toBe(3);
    const nextBtn = container.querySelector(".hf-carousel__next") as HTMLButtonElement;
    fireEvent.click(nextBtn);
    expect(nextBtn.disabled).toBe(true);
    const rmBtn = container.querySelector(".hf-chip__remove") as HTMLButtonElement;
    fireEvent.click(rmBtn);
    expect(onRemove).toHaveBeenCalledTimes(1);
    unmount();
  });

  it("renders Column, DataTable, and DataView", () => {
    const { container, unmount } = render(() => (
      <div>
        <Column field="name" header="Name" />
        <DataTable
          value={[
            { name: "Zeta", score: 10 },
            { name: "Alpha", score: 20 },
          ]}
          columns={[
            { field: "name", header: "Name", sortable: true },
            { field: "score", header: "Score" },
          ]}
          stripedRows
          paginator
          rows={5}
        />
        <DataView value={["Card 1", "Card 2"]} layout="grid" />
      </div>
    ));
    const sortBtn = container.querySelector(".hf-data-table__sort-btn") as HTMLElement;
    fireEvent.click(sortBtn);
    expect(container.querySelector("tbody tr td")?.textContent).toBe("Alpha");
    expect(container.querySelector(".hf-dataview--grid")).not.toBeNull();
    unmount();
  });

  it("renders Divider, Fieldset, FloatLabel, and Image", () => {
    const { container, unmount } = render(() => (
      <div>
        <Divider type="dashed">Section</Divider>
        <Fieldset legend="Details" toggleable>
          Fieldset body
        </Fieldset>
        <FloatLabel>
          <input />
        </FloatLabel>
        <Image src="/img.png" alt="Sample" preview />
      </div>
    ));
    expect(container.querySelector(".hf-divider__content")?.textContent).toBe("Section");
    const legend = container.querySelector(".hf-fieldset__legend") as HTMLElement;
    fireEvent.click(legend);
    expect(container.querySelector(".hf-fieldset__content")).toBeNull();
    const img = container.querySelector(".hf-image__img") as HTMLElement;
    fireEvent.click(img);
    expect(container.querySelector(".hf-image__preview-mask")).not.toBeNull();
    unmount();
  });

  it("renders InlineMessage, Message, InputNumber, and Knob", () => {
    const onNumChange = vi.fn();
    const { container, unmount } = render(() => (
      <div>
        <InlineMessage severity="warn" text="Inline warn" />
        <Message severity="success" text="Saved message" />
        <InputNumber value={25} onChange={onNumChange} />
        <Knob value={50} size={90} />
      </div>
    ));
    expect(container.querySelector(".hf-inline-message--warn")?.textContent).toBe("Inline warn");
    expect(container.querySelector(".hf-message--success")?.textContent).toBe("Saved message");
    expect(container.querySelector(".hf-knob__value")?.textContent).toBe("50");
    unmount();
  });

  it("renders Menu, MultiSelect, Paginator, and Panel", () => {
    const cmd = vi.fn();
    const { container, unmount } = render(() => (
      <div>
        <Menu model={[{ label: "Edit", icon: "check", command: cmd }, { separator: true }]} />
        <MultiSelect
          options={[
            { label: "One", value: "1" },
            { label: "Two", value: "2" },
          ]}
          value={["1"]}
        />
        <Paginator first={0} rows={10} totalRecords={20} />
        <Panel header="Panel Header" toggleable>
          Panel Content
        </Panel>
      </div>
    ));
    fireEvent.click(container.querySelector(".hf-menu-item") as HTMLElement);
    expect(cmd).toHaveBeenCalledTimes(1);
    fireEvent.click(container.querySelector(".hf-multiselect__trigger") as HTMLElement);
    expect(document.body.querySelector(".hf-multiselect__panel")).not.toBeNull();
    expect(container.querySelector(".hf-paginator__current")?.textContent).toContain("Page 1 of 2");
    unmount();
  });

  it("renders Password, PremiumBadge, ProgressBar, ProgressSpinner, RadioButton, Rating, Select, Skeleton, and Slider", () => {
    const { container, unmount } = render(() => (
      <div>
        <Password value="12345" toggleMask />
        <PremiumBadge isPremium label="VIP" />
        <ProgressBar value={45} showValue />
        <ProgressSpinner size={36} />
        <RadioButton value="r1" checked />
        <Rating value={4} stars={5} />
        <Select options={[{ label: "Alpha", value: "a" }]} value="a" size="sm" />
        <Skeleton shape="circle" size="2rem" />
        <Slider value={30} min={0} max={100} />
      </div>
    ));
    const pwToggle = container.querySelector(".hf-password__toggle") as HTMLButtonElement;
    fireEvent.click(pwToggle);
    expect((container.querySelector(".hf-password__input") as HTMLInputElement).type).toBe("text");
    expect(container.querySelector(".hf-premium-badge__label")?.textContent).toBe("VIP");
    expect(container.querySelector(".hf-progressbar__label")?.textContent).toBe("45%");
    expect(container.querySelectorAll(".hf-rating-item--active").length).toBe(4);
    expect(container.querySelector(".hf-skeleton--circle")).not.toBeNull();
    unmount();
  });

  it("renders Steps, Tabs, Textarea, Timeline, Toast, Toolbar, AppNavbar links, and StatsCard icon/highlight", () => {
    const { container, unmount } = render(() => (
      <div>
        <Steps model={[{ label: "One" }, { label: "Two" }]} activeIndex={1} />
        <Tabs
          items={[
            { value: "1", label: "Tab A", content: "Content A" },
            { value: "2", label: "Tab B", content: "Content B" },
          ]}
        />
        <Textarea value="Hello" invalid />
        <Timeline value={[{ status: "Active", date: "Now" }]} />
        <Toast messages={[{ id: 1, severity: "info", summary: "Info", detail: "Detail" }]} />
        <Toolbar start={<span>Start</span>} center={<span>Center</span>} end={<span>End</span>} />
        <AppNavbar
          brandName="Rivet"
          logoSrc="/logo.svg"
          links={[{ label: "Docs", href: "/docs", active: true }]}
        />
        <StatsCard label="Nodes" value="12" icon="server" highlight />
      </div>
    ));
    expect(container.querySelector(".hf-steps__item--completed")).not.toBeNull();
    const tabs = container.querySelectorAll(".hf-tabs__tab");
    fireEvent.click(tabs[1]);
    expect(container.querySelector(".hf-tabs__panel")?.textContent).toBe("Content B");
    expect(container.querySelector(".hf-toast-title")?.textContent).toBe("Info");
    expect(container.querySelector(".hf-navbar__link--active")?.textContent).toBe("Docs");
    expect(container.querySelector(".hf-stats-card--highlight")).not.toBeNull();
    expect(container.querySelector(".hf-stats-card__icon")).not.toBeNull();
    unmount();
  });
});
