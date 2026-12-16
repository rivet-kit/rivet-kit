import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@solidjs/testing-library";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionPanel,
  AppFooter,
  AppNavbar,
  Badge,
  Breadcrumb,
  Card,
  Carousel,
  Chip,
  DataTable,
  Dialog,
  Drawer,
  HfIcon,
  InputNumber,
  Knob,
  Menu,
  MultiSelect,
  Paginator,
  Panel,
  ProgressBar,
  Rating,
  Select,
  Skeleton,
  Slider,
  StatsCard,
  Steps,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Tag,
  Textarea,
  Timeline,
  Toast,
  ToggleSwitch,
  toastStore,
  useToast,
} from "../index";

describe("SolidJS Extended Coverage", () => {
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

  it("covers Dialog teleport={true}, teleport={false}, Escape, backdrop, Tab trap, and JSX header/footer", () => {
    const onHide = vi.fn();
    const { container, unmount } = render(() => (
      <Dialog
        visible
        id="solid-dlg-portal"
        header="Portalled Dialog"
        footer={<span>Footer actions</span>}
        teleport={true}
        onHide={onHide}
      >
        <p>Body</p>
      </Dialog>
    ));
    expect(container.querySelector(".hf-dialog")).toBeNull();
    const portalled = document.body.querySelector("#solid-dlg-portal");
    expect(portalled).not.toBeNull();
    expect(portalled?.textContent).toContain("Footer actions");

    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));
    const backdrop = portalled?.querySelector(".hf-dialog__backdrop") as HTMLElement;
    fireEvent.click(backdrop);
    expect(onHide).toHaveBeenCalledTimes(1);
    unmount();

    const onHide2 = vi.fn();
    const { container: inlineContainer, unmount: unmount2 } = render(() => (
      <Dialog
        visible
        header={<span>JSX Header</span>}
        teleport={false}
        blockScroll={false}
        onHide={onHide2}
      >
        <p>Inline body</p>
      </Dialog>
    ));
    expect(inlineContainer.querySelector(".hf-dialog")).not.toBeNull();
    expect(inlineContainer.textContent).toContain("JSX Header");
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(onHide2).toHaveBeenCalledTimes(1);
    unmount2();
  });

  it("covers Drawer teleport={true}, teleport={false}, Escape, backdrop, Tab trap, and JSX header", () => {
    const onHide = vi.fn();
    const { container, unmount } = render(() => (
      <Drawer
        visible
        id="solid-drw-portal"
        header="Portalled Drawer"
        position="left"
        teleport={true}
        onHide={onHide}
      >
        <p>Drawer content</p>
      </Drawer>
    ));
    expect(container.querySelector(".hf-drawer")).toBeNull();
    const portalled = document.body.querySelector("#solid-drw-portal");
    expect(portalled).not.toBeNull();
    expect(portalled?.className).toContain("hf-drawer--left");

    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));
    const backdrop = portalled?.querySelector(".hf-drawer__backdrop") as HTMLElement;
    fireEvent.click(backdrop);
    expect(onHide).toHaveBeenCalledTimes(1);
    unmount();

    const onHide2 = vi.fn();
    const { container: inlineContainer, unmount: unmount2 } = render(() => (
      <Drawer
        visible
        header={<span>JSX Drawer Header</span>}
        position="top"
        teleport={false}
        blockScroll={false}
        onHide={onHide2}
      >
        <p>Inline drawer</p>
      </Drawer>
    ));
    expect(inlineContainer.querySelector(".hf-drawer--top")).not.toBeNull();
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(onHide2).toHaveBeenCalledTimes(1);
    unmount2();
  });

  it("covers DataTable sorting cycles, pagination, rowClick, rowClass, loading, and empty state", () => {
    const onSort = vi.fn();
    const onPageChange = vi.fn();
    const onRowClick = vi.fn();
    const data = Array.from({ length: 12 }, (_, i) => ({
      name: `Row ${String(i + 1).padStart(2, "0")}`,
      score: i * 10,
    }));

    const { container, unmount } = render(() => (
      <DataTable
        value={data}
        columns={[
          { field: "name", header: "Name", sortable: true },
          {
            field: "score",
            header: "Score",
            sortable: true,
            body: (r) => <b>{String(r.score)}</b>,
          },
        ]}
        paginator
        rows={5}
        stripedRows
        rowClass={(_, idx) => (idx === 0 ? "first-row" : undefined)}
        onRowClick={onRowClick}
        onSort={onSort}
        onPageChange={onPageChange}
      />
    ));

    const sortBtns = container.querySelectorAll(".hf-data-table__sort-btn");
    fireEvent.click(sortBtns[0]);
    fireEvent.click(sortBtns[0]);
    fireEvent.click(sortBtns[0]);
    fireEvent.click(sortBtns[1]);
    expect(onSort).toHaveBeenCalledTimes(4);

    const nextBtn = container.querySelector(".hf-paginator__next") as HTMLButtonElement;
    fireEvent.click(nextBtn);
    expect(onPageChange).toHaveBeenCalled();

    const firstRow = container.querySelector("tbody tr") as HTMLElement;
    fireEvent.click(firstRow);
    expect(onRowClick).toHaveBeenCalled();
    unmount();

    // Auto-inferred columns, loading, and empty state
    const { container: c2, unmount: u2 } = render(() => (
      <div>
        <DataTable value={[{ a: 1, b: 2 }]} />
        <DataTable value={[]} columns={[{ field: "a", header: "A" }]} emptyMessage="Empty!" />
        <DataTable value={[]} columns={[{ field: "a", header: "A" }]} loading />
      </div>
    ));
    expect(c2.textContent).toContain("Empty!");
    u2();
  });

  it("covers Menu commands, keyboard activation, links, disabled items, and separators", () => {
    const cmd = vi.fn();
    const disabledCmd = vi.fn();
    const { container, unmount } = render(() => (
      <Menu
        model={[
          { label: "Action", icon: "check", command: cmd },
          { label: "Docs", icon: "info", url: "/docs" },
          { label: "Disabled", disabled: true, command: disabledCmd },
          { separator: true },
        ]}
      />
    ));
    const items = container.querySelectorAll('[role="menuitem"]');
    fireEvent.click(items[0]);
    expect(cmd).toHaveBeenCalledTimes(1);
    fireEvent.click(items[2]);
    expect(disabledCmd).not.toHaveBeenCalled();
    expect(container.querySelector('a[href="/docs"]')).not.toBeNull();
    unmount();
  });

  it("covers Accordion single/multiple + compound and Tabs items + compound", () => {
    const onAccChange = vi.fn();
    const { container: accEl, unmount: u1 } = render(() => (
      <div>
        <Accordion
          multiple
          onValueChange={onAccChange}
          items={[
            { value: "1", header: "One", content: "Body 1" },
            { value: "2", header: "Two", content: "Body 2" },
            { value: "3", header: "Three", content: "Body 3", disabled: true },
          ]}
        />
        <Accordion>
          <AccordionPanel value="c1">
            <AccordionHeader>Compound H1</AccordionHeader>
            <AccordionContent>Compound C1</AccordionContent>
          </AccordionPanel>
        </Accordion>
      </div>
    ));
    const headers = accEl.querySelectorAll(".hf-accordion-header");
    fireEvent.click(headers[0]);
    fireEvent.click(headers[1]);
    fireEvent.click(headers[0]);
    fireEvent.click(headers[3]);
    expect(onAccChange).toHaveBeenCalled();
    expect(accEl.textContent).toContain("Compound C1");
    u1();

    const onTabChange = vi.fn();
    const { container: tabEl, unmount: u2 } = render(() => (
      <div>
        <Tabs
          onValueChange={onTabChange}
          items={[
            { value: "a", label: "Tab A", content: "Content A" },
            { value: "b", label: "Tab B", content: "Content B" },
            { value: "c", label: "Tab C", content: "Content C", disabled: true },
          ]}
        />
        <Tabs defaultValue="x">
          <TabList>
            <Tab value="x">X</Tab>
            <Tab value="y">Y</Tab>
          </TabList>
          <TabPanels>
            <TabPanel value="x">Panel X</TabPanel>
            <TabPanel value="y">Panel Y</TabPanel>
          </TabPanels>
        </Tabs>
      </div>
    ));
    const tabs = tabEl.querySelectorAll('[role="tab"]');
    fireEvent.click(tabs[1]);
    expect(onTabChange).toHaveBeenCalledWith("b");
    fireEvent.click(tabs[4]);
    expect(tabEl.textContent).toContain("Panel Y");
    u2();
  });

  it("covers Paginator, Rating, Knob, Carousel, Steps, Timeline, Panel, InputNumber, Select, Toast", () => {
    const onPage = vi.fn();
    const onRate = vi.fn();
    const onStep = vi.fn();
    const onPanel = vi.fn();
    const onNum = vi.fn();
    const onSel = vi.fn();
    const onToastClose = vi.fn();

    const { container, unmount } = render(() => (
      <div>
        <Paginator first={0} rows={10} totalRecords={30} onPageChange={onPage} />
        <Rating value={2} stars={5} onChange={onRate} />
        <Rating value={3} readonly />
        <Knob value={60} min={0} max={100} size={90} />
        <Carousel value={["S1", "S2", "S3"]} numVisible={1} />
        <Steps
          model={[{ label: "Step 1" }, { label: "Step 2" }, { label: "Step 3" }]}
          activeIndex={0}
          readonly={false}
          onSelect={onStep}
        />
        <Timeline
          layout="horizontal"
          value={[
            { status: "Created", date: "09:00", content: "Started" },
            { status: "Shipped", date: "10:00", content: "Done" },
          ]}
        />
        <Panel header="Collapsible" toggleable onToggle={onPanel}>
          <p>Panel content</p>
        </Panel>
        <InputNumber value={10} min={0} max={100} onChange={onNum} />
        <Select
          options={[
            { label: "Plain", value: "plain" },
            { label: "Custom", value: "c1" },
          ]}
          placeholder="Select..."
          size="large"
          invalid
          onChange={onSel}
        />
        <Toast
          messages={[{ id: 1, severity: "warn", summary: "Warn", detail: "Detail" }]}
          onClose={onToastClose}
        />
      </div>
    ));

    fireEvent.click(container.querySelector(".hf-paginator__next") as HTMLButtonElement);
    expect(onPage).toHaveBeenCalledWith({ first: 10, rows: 10, page: 1 });

    const ratingBtns = container.querySelectorAll(".hf-rating button");
    fireEvent.click(ratingBtns[3]);
    expect(onRate).toHaveBeenCalledWith(4);

    const carNext = container.querySelector(".hf-carousel__next") as HTMLButtonElement;
    const carPrev = container.querySelector(".hf-carousel__prev") as HTMLButtonElement;
    fireEvent.click(carNext);
    fireEvent.click(carPrev);

    const stepItems = container.querySelectorAll(".hf-steps__item");
    fireEvent.click(stepItems[1]);
    expect(onStep).toHaveBeenCalled();

    fireEvent.click(container.querySelector(".hf-panel__header") as HTMLElement);
    expect(onPanel).toHaveBeenCalledWith(true);

    const numInput = container.querySelector('input[type="number"]') as HTMLInputElement;
    fireEvent.input(numInput, { target: { value: "25" } });
    expect(onNum).toHaveBeenCalledWith(25);
    fireEvent.input(numInput, { target: { value: "" } });
    expect(onNum).toHaveBeenCalledWith(undefined);

    const selectEl = container.querySelector("select") as HTMLSelectElement;
    fireEvent.change(selectEl, { target: { value: "c1" } });
    expect(onSel).toHaveBeenCalledWith("c1");

    const toastItem = container.querySelector(".hf-toast-item") as HTMLElement;
    fireEvent.mouseEnter(toastItem);
    fireEvent.mouseLeave(toastItem);
    fireEvent.click(container.querySelector(".hf-toast-close") as HTMLButtonElement);
    expect(onToastClose).toHaveBeenCalledWith(1);
    unmount();

    // Uncontrolled Toast wired to toastStore
    const { container: t2, unmount: u2 } = render(() => <Toast />);
    toastStore.add({ summary: "From Store", detail: "Synced", severity: "info", life: 0 });
    expect(t2.querySelector(".hf-toast-item")).not.toBeNull();
    fireEvent.click(t2.querySelector(".hf-toast-close") as HTMLButtonElement);
    expect(toastStore.getMessages().length).toBe(0);
    u2();
  });

  it("renders range Slider track, filled range bar, and single Slider", () => {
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
    fireEvent.input(inputs[0], { target: { value: "160" } });
    expect(onChange).toHaveBeenCalledWith([160, 215]);
    fireEvent.input(inputs[1], { target: { value: "230" } });
    expect(onChange).toHaveBeenCalledWith([140, 230]);
    unmount();

    const onSingle = vi.fn();
    const { container: s2, unmount: u2 } = render(() => (
      <Slider value={30} min={0} max={100} onChange={onSingle} />
    ));
    fireEvent.input(s2.querySelector('input[type="range"]') as HTMLInputElement, {
      target: { value: "60" },
    });
    expect(onSingle).toHaveBeenCalledWith(60);
    u2();
  });

  it("exercises MultiSelect keyboard nav, showClear, display='chip', filter, and Escape", () => {
    const onChange = vi.fn();
    const { container, unmount } = render(() => (
      <MultiSelect
        options={[{ label: "Alpha", value: "a" }, { label: "Beta", value: "b" }, "Gamma"]}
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
    const filterInput = container.querySelector(".hf-multiselect__filter") as HTMLInputElement;
    fireEvent.input(filterInput, { target: { value: "zzz" } });
    expect(container.querySelector(".hf-multiselect__empty")).not.toBeNull();
    fireEvent.input(filterInput, { target: { value: "" } });
    fireEvent.keyDown(trigger, { key: "ArrowUp" });
    fireEvent.keyDown(trigger, { key: "End" });
    fireEvent.keyDown(trigger, { key: "Home" });
    fireEvent.keyDown(trigger, { key: "Enter" });
    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(container.querySelector('[role="listbox"]')).toBeNull();
    unmount();
  });

  it("renders AppNavbar, AppFooter, HfIcon shapes, StatsCard, Card, Chip, Breadcrumb, ToggleSwitch", () => {
    const onToggleTheme = vi.fn();
    const onUpdateLocale = vi.fn();
    const onSubmit = vi.fn((e: SubmitEvent) => e.preventDefault());
    const onChipRm = vi.fn();

    const { container, unmount } = render(() => (
      <div>
        <AppNavbar
          brandName="Rivet"
          logoSrc="/logo.svg"
          homeTo="/home"
          links={[{ label: "Docs", href: "/docs", active: true }]}
          locale="en"
          localeOptions={[
            { label: "English", value: "en" },
            { label: "Deutsch", value: "de" },
          ]}
          themeIcon="moon"
          themeLabel="Toggle theme"
          onToggleTheme={onToggleTheme}
          onUpdateLocale={onUpdateLocale}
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
          onSubmitNewsletter={onSubmit}
        />
        <HfIcon name="plus" />
        <HfIcon name="alertCircle" />
        <HfIcon name="calendar" />
        <HfIcon name="star" />
        <HfIcon name="settings" />
        <HfIcon name="unknown-glyph" />
        <StatsCard label="Load" value="1.2" color="amber" highlight />
        <Card title="T" subtitle="S" footer={<span>F</span>}>
          <span>C</span>
        </Card>
        <Chip label="Removable" removable onRemove={onChipRm} />
        <Breadcrumb model={[{ label: "Home", url: "/" }, { label: "Act" }]} />
        <ToggleSwitch checked={false} disabled />
      </div>
    ));

    const themeBtn = container.querySelector('button[aria-label="Toggle theme"]') as HTMLElement;
    if (themeBtn) fireEvent.click(themeBtn);
    const localeSel = container.querySelector("select") as HTMLSelectElement | null;
    if (localeSel) fireEvent.change(localeSel, { target: { value: "de" } });
    const form = container.querySelector("form");
    if (form) fireEvent.submit(form);
    const statsEl = container.querySelector(".hf-stats-card") as HTMLElement;
    fireEvent.click(statsEl);
    fireEvent.click(container.querySelector(".hf-chip__remove") as HTMLElement);
    expect(onChipRm).toHaveBeenCalledTimes(1);
    unmount();
  });

  it("covers extra branches across Select, Skeleton, MultiSelect, Dialog, Drawer, AppNavbar, AppFooter, ProgressBar, Badge, Tag, Textarea", () => {
    const onEmail = vi.fn();
    const { container, unmount } = render(() => (
      <div>
        <Select options={[{ label: "One", value: "1" }]} value="1" size="small" disabled />
        <Skeleton shape="circle" size="2rem" />
        <Skeleton width="100px" height="20px" borderRadius="4px" />
        <ProgressBar mode="indeterminate" />
        <ProgressBar value={40} showValue={false} />
        <Badge value="Warn" severity="warn" size="small" />
        <Badge value="Err" severity="danger" />
        <Tag value="Hot" severity="danger" icon="star" />
        <Tag value="Ok" severity="success" />
        <Textarea value="text" size="small" invalid />
        <Textarea value="text" size="large" disabled />
        <StatsCard label="A" value="1" color="red" icon="check" helpText="help" />
        <StatsCard label="B" value="2" color="default" />
        <MultiSelect
          options={[
            { label: "A", value: "a" },
            { label: "B", value: "b" },
            { label: "C", value: "c" },
            { label: "D", value: "d" },
          ]}
          value={["a", "b", "c", "d"]}
          maxSelectedLabels={2}
          selectedItemsLabel="{0} picked"
          disabled
          invalid
        />
        <Dialog
          visible
          teleport={false}
          closable={false}
          dismissableMask={false}
          closeOnEscape={false}
        >
          <span>Locked</span>
        </Dialog>
        <Drawer
          visible
          teleport={false}
          closable={false}
          dismissableMask={false}
          closeOnEscape={false}
        >
          <span>Locked drawer</span>
        </Drawer>
        <AppNavbar
          brand={<span>CustomBrand</span>}
          actions={<button type="button">Action</button>}
          links={[{ label: "Home", href: "/" }]}
        />
        <AppFooter appName="MyApp" newsletterTitle="News" onUpdateNewsletterEmail={onEmail}>
          <span>Extra footer</span>
        </AppFooter>
      </div>
    ));

    const toggleMenuBtn = container.querySelector(
      ".hf-navbar__menu-btn, .hf-navbar__toggle",
    ) as HTMLElement | null;
    if (toggleMenuBtn) fireEvent.click(toggleMenuBtn);
    const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement | null;
    if (emailInput) fireEvent.input(emailInput, { target: { value: "x@y.com" } });
    fireEvent.click(container.querySelector(".hf-dialog__backdrop") as HTMLElement);
    fireEvent.click(container.querySelector(".hf-drawer__backdrop") as HTMLElement);
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    unmount();
  });
});
