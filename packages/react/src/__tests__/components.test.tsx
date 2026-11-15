import { describe, it, expect, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "../components/Button";
import { Badge } from "../components/Badge";
import { PremiumBadge } from "../components/PremiumBadge";
import { Card } from "../components/Card";
import { InputText } from "../components/InputText";
import { Checkbox } from "../components/Checkbox";
import { ToggleSwitch } from "../components/ToggleSwitch";
import { Select } from "../components/Select";
import { Tag } from "../components/Tag";
import { Chip } from "../components/Chip";
import { Avatar } from "../components/Avatar";
import { Divider } from "../components/Divider";
import { Dialog } from "../components/Dialog";
import { Drawer } from "../components/Drawer";
import { Panel } from "../components/Panel";
import { Fieldset } from "../components/Fieldset";
import { Toolbar } from "../components/Toolbar";
import { Rating } from "../components/Rating";
import { Knob } from "../components/Knob";
import { ProgressBar } from "../components/ProgressBar";
import { Skeleton } from "../components/Skeleton";
import { StatsCard } from "../components/StatsCard";
import { HfIcon } from "../components/HfIcon";
import { Breadcrumb } from "../components/Breadcrumb";
import { Steps } from "../components/Steps";
import { Timeline } from "../components/Timeline";
import { Menu } from "../components/Menu";
import { Paginator } from "../components/Paginator";
import { Message } from "../components/Message";
import { InlineMessage } from "../components/InlineMessage";
import {
  Accordion,
  AccordionPanel,
  AccordionHeader,
  AccordionContent,
} from "../components/Accordion";
import { Tabs, TabList, Tab, TabPanels, TabPanel } from "../components/Tabs";
import { DataTable } from "../components/DataTable";
import { Column } from "../components/Column";
import { DataView } from "../components/DataView";
import { Carousel } from "../components/Carousel";
import { MultiSelect } from "../components/MultiSelect";
import { RadioButton } from "../components/RadioButton";
import { useToast, toastStore } from "../components/Toast";

describe("@rivet-kit/react UI components", () => {
  it("renders Button with label and handles click", () => {
    const handleClick = vi.fn();
    render(<Button label="Submit" onClick={handleClick} variant="primary" size="md" />);
    const btn = screen.getByRole("button", { name: "Submit" });
    expect(btn).toBeDefined();
    expect(btn.className).toContain("hf-btn");
    expect(btn.className).toContain("hf-btn--primary");
    fireEvent.click(btn);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders Button with loading state and disables click", () => {
    const handleClick = vi.fn();
    render(<Button label="Loading" loading onClick={handleClick} />);
    const btn = screen.getByRole("button");
    expect(btn.className).toContain("hf-btn--loading");
    fireEvent.click(btn);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("renders Badge and PremiumBadge", () => {
    render(
      <>
        <Badge value="99+" severity="success" size="large" />
        <PremiumBadge isPremium />
      </>,
    );
    expect(screen.getByText("99+")).toBeDefined();
    expect(screen.getByText("Premium")).toBeDefined();
  });

  it("renders Card with header and content", () => {
    render(
      <Card header={<div>Card Header</div>} title="Card Title">
        <div>Card Content</div>
      </Card>,
    );
    expect(screen.getByText("Card Header")).toBeDefined();
    expect(screen.getByText("Card Title")).toBeDefined();
    expect(screen.getByText("Card Content")).toBeDefined();
  });

  it("renders InputText and handles onChange", () => {
    const handleChange = vi.fn();
    render(<InputText placeholder="Enter name" onChange={handleChange} />);
    const input = screen.getByPlaceholderText("Enter name") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "John" } });
    expect(handleChange).toHaveBeenCalled();
  });

  it("renders Checkbox and ToggleSwitch", () => {
    const handleCheck = vi.fn();
    const handleToggle = vi.fn();
    render(
      <>
        <Checkbox checked={false} onChange={handleCheck} data-testid="check" />
        <ToggleSwitch checked={false} onChange={handleToggle} data-testid="toggle" />
      </>,
    );
    fireEvent.click(screen.getByTestId("check"));
    expect(handleCheck).toHaveBeenCalledWith(true);

    fireEvent.click(screen.getByTestId("toggle"));
    expect(handleToggle).toHaveBeenCalledWith(true);
  });

  it("renders Select and handles change", () => {
    const handleChange = vi.fn();
    const options = [
      { label: "Option 1", value: "opt1" },
      { label: "Option 2", value: "opt2" },
    ];
    render(<Select options={options} onChange={handleChange} data-testid="select" />);
    const select = screen.getByTestId("select");
    fireEvent.change(select, { target: { value: "opt2" } });
    expect(handleChange).toHaveBeenCalledWith("opt2");
  });

  it("renders Tag, Chip, Avatar, and Divider", () => {
    render(
      <>
        <Tag value="Success" severity="success" />
        <Chip label="React Chip" removable />
        <Avatar label="JD" />
        <Divider />
      </>,
    );
    expect(screen.getByText("Success")).toBeDefined();
    expect(screen.getByText("React Chip")).toBeDefined();
    expect(screen.getByText("JD")).toBeDefined();
  });

  it("renders Dialog when visible", () => {
    const handleHide = vi.fn();
    const { rerender } = render(
      <Dialog visible={false} header="Modal" onHide={handleHide}>
        Content
      </Dialog>,
    );
    expect(screen.queryByText("Modal")).toBeNull();

    rerender(
      <Dialog visible={true} header="Modal" onHide={handleHide}>
        Content
      </Dialog>,
    );
    expect(screen.getByText("Modal")).toBeDefined();
    expect(screen.getByText("Content")).toBeDefined();
  });

  it("renders Tabs and switches active tab", () => {
    render(
      <Tabs defaultValue="t1">
        <TabList>
          <Tab value="t1">Tab One</Tab>
          <Tab value="t2">Tab Two</Tab>
        </TabList>
        <TabPanels>
          <TabPanel value="t1">Content One</TabPanel>
          <TabPanel value="t2">Content Two</TabPanel>
        </TabPanels>
      </Tabs>,
    );
    expect(screen.getByText("Content One")).toBeDefined();
    expect(screen.queryByText("Content Two")).toBeNull();

    fireEvent.click(screen.getByText("Tab Two"));
    expect(screen.queryByText("Content One")).toBeNull();
    expect(screen.getByText("Content Two")).toBeDefined();
  });

  it("renders Accordion and toggles panels", () => {
    render(
      <Accordion>
        <AccordionPanel value="p1">
          <AccordionHeader>Panel Header</AccordionHeader>
          <AccordionContent>Panel Content</AccordionContent>
        </AccordionPanel>
      </Accordion>,
    );
    expect(screen.queryByText("Panel Content")).toBeNull();

    fireEvent.click(screen.getByText("Panel Header"));
    expect(screen.getByText("Panel Content")).toBeDefined();
  });

  it("renders DataTable with columns and data", () => {
    const data = [
      { id: 1, name: "Alice", role: "Admin" },
      { id: 2, name: "Bob", role: "User" },
    ];
    render(
      <DataTable value={data}>
        <Column field="name" header="Name" />
        <Column field="role" header="Role" />
      </DataTable>,
    );
    expect(screen.getByText("Alice")).toBeDefined();
    expect(screen.getByText("Bob")).toBeDefined();
  });

  it("renders StatsCard with icon and label", () => {
    render(<StatsCard label="Total Users" value="1,240" color="green" highlight />);
    expect(screen.getByText("Total Users")).toBeDefined();
    expect(screen.getByText("1,240")).toBeDefined();
  });

  it("renders HfIcon with given name or token", () => {
    render(
      <>
        <HfIcon name="sun" size={24} data-testid="icon-sun" />
        <HfIcon token="user.profile" data-testid="icon-user" />
      </>,
    );
    expect(screen.getByTestId("icon-sun")).toBeDefined();
    expect(screen.getByTestId("icon-user")).toBeDefined();
  });

  it("renders external icons from Pictogrammers / @mdi/js and custom registries", async () => {
    const { registerIcon } = await import("../icons/iconRegistry");
    const mdiPath =
      "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z";

    registerIcon("mdi:account", mdiPath);

    render(
      <>
        <HfIcon path={mdiPath} data-testid="icon-direct-path" />
        <HfIcon name={mdiPath} data-testid="icon-autopath" />
        <HfIcon name="mdi:account" data-testid="icon-registered" />
        <HfIcon path={mdiPath} viewBox="0 0 32 32" data-testid="icon-viewbox" />
      </>,
    );

    const direct = screen.getByTestId("icon-direct-path");
    expect(direct).toBeDefined();
    expect(direct.querySelector("path")?.getAttribute("d")).toBe(mdiPath);

    const autopath = screen.getByTestId("icon-autopath");
    expect(autopath.querySelector("path")?.getAttribute("d")).toBe(mdiPath);

    const registered = screen.getByTestId("icon-registered");
    expect(registered.querySelector("path")?.getAttribute("d")).toBe(mdiPath);

    const customVb = screen.getByTestId("icon-viewbox");
    expect(customVb.getAttribute("viewBox")).toBe("0 0 32 32");
  });

  it("renders Drawer, Panel, Fieldset, and Toolbar", () => {
    render(
      <>
        <Drawer visible header="Drawer Header">
          Drawer Body
        </Drawer>
        <Panel header="Panel Header">Panel Body</Panel>
        <Fieldset legend="Fieldset Legend">Fieldset Body</Fieldset>
        <Toolbar start={<span>Start</span>} end={<span>End</span>} />
      </>,
    );
    expect(screen.getByText("Drawer Header")).toBeDefined();
    expect(screen.getByText("Panel Header")).toBeDefined();
    expect(screen.getByText("Fieldset Legend")).toBeDefined();
    expect(screen.getByText("Start")).toBeDefined();
  });

  it("renders Rating, Knob, ProgressBar, and Skeleton", () => {
    render(
      <>
        <Rating value={4} />
        <Knob value={50} />
        <ProgressBar value={75} showValue />
        <Skeleton />
      </>,
    );
    expect(screen.getByText("50")).toBeDefined();
    expect(screen.getByText("75%")).toBeDefined();
  });

  it("renders Breadcrumb, Steps, Timeline, Menu, and Paginator", () => {
    render(
      <>
        <Breadcrumb model={[{ label: "Docs" }]} />
        <Steps model={[{ label: "Step 1" }]} />
        <Timeline value={[{ status: "Shipped" }]} />
        <Menu model={[{ label: "Profile" }]} />
        <Paginator totalRecords={50} rows={10} />
      </>,
    );
    expect(screen.getByText("Docs")).toBeDefined();
    expect(screen.getByText("Step 1")).toBeDefined();
    expect(screen.getByText("Shipped")).toBeDefined();
    expect(screen.getByText("Profile")).toBeDefined();
  });

  it("renders Message and InlineMessage", () => {
    render(
      <>
        <Message severity="success">Success message</Message>
        <InlineMessage severity="warn">Warning message</InlineMessage>
      </>,
    );
    expect(screen.getByText("Success message")).toBeDefined();
    expect(screen.getByText("Warning message")).toBeDefined();
  });

  it("manages toast notifications through toastStore and useToast hook", () => {
    toastStore.clear();
    const { add, clear } = useToast();
    add({ summary: "Test Toast", detail: "Details here", severity: "info" });
    expect(toastStore.getMessages()).toHaveLength(1);
    expect(toastStore.getMessages()[0].summary).toBe("Test Toast");
    clear();
    expect(toastStore.getMessages()).toHaveLength(0);
  });

  it("renders MultiSelect and RadioButton with type safety", () => {
    const handleMultiChange = vi.fn();
    const handleRadioChange = vi.fn();
    render(
      <>
        <MultiSelect
          options={[
            { label: "Option A", value: "a" },
            { label: "Option B", value: "b" },
          ]}
          value={["a"]}
          onChange={handleMultiChange}
        />
        <RadioButton
          name="group"
          value="selected-val"
          checked={false}
          onChange={handleRadioChange}
        />
      </>,
    );
    fireEvent.click(screen.getByRole("combobox"));
    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(2);
    const radio = screen.getByRole("radio");
    fireEvent.click(radio);
    expect(handleRadioChange).toHaveBeenCalledWith("selected-val");
  });

  it("renders DataView and Carousel standalone components", () => {
    render(
      <>
        <DataView
          value={[{ id: "1", name: "Item 1" }]}
          itemTemplate={(item) => <div>{item.name}</div>}
        />
        <Carousel
          value={[{ id: "1", title: "Slide 1" }]}
          itemTemplate={(slide) => <div>{slide.title}</div>}
        />
      </>,
    );
    expect(screen.getByText("Item 1")).toBeDefined();
    expect(screen.getByText("Slide 1")).toBeDefined();
  });
});
