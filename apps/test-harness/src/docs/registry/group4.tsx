import {
  Badge,
  Breadcrumb,
  Column,
  DataTable,
  Menu,
  Paginator,
  Steps,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
} from "@rivet-kit/react";
import type { ComponentDoc } from "../docTypes";

/** Component documentation entries (group 4). */
export const group4Docs: ComponentDoc[] = [
  {
    id: "tabs",
    name: "Tabs",
    category: "Data & Layout",
    description: "Tabbed interface with roving tabindex and arrow-key navigation.",
    defaultControls: {},
    props: [
      { name: "value", type: "string | number", description: "Controlled active tab value" },
      { name: "defaultValue", type: "string | number", description: "Initial active tab value" },
    ],
    renderPreview: () => (
      <div style={{ width: "100%", maxWidth: "420px" }}>
        <Tabs defaultValue="overview">
          <TabList>
            <Tab value="overview">Overview</Tab>
            <Tab value="metrics">Metrics</Tab>
          </TabList>
          <TabPanels>
            <TabPanel value="overview">Overview tab panel content.</TabPanel>
            <TabPanel value="metrics">Metrics tab panel content.</TabPanel>
          </TabPanels>
        </Tabs>
      </div>
    ),
    generateReactCode: () =>
      `<Tabs defaultValue="overview">
  <TabList>
    <Tab value="overview">Overview</Tab>
    <Tab value="metrics">Metrics</Tab>
  </TabList>
  <TabPanels>
    <TabPanel value="overview">Overview content</TabPanel>
    <TabPanel value="metrics">Metrics content</TabPanel>
  </TabPanels>
</Tabs>`,
    generateVueCode: () =>
      `<Tabs default-value="overview">
  <TabList>
    <Tab value="overview">Overview</Tab>
    <Tab value="metrics">Metrics</Tab>
  </TabList>
  <TabPanels>
    <TabPanel value="overview">Overview content</TabPanel>
    <TabPanel value="metrics">Metrics content</TabPanel>
  </TabPanels>
</Tabs>`,
  },
  {
    id: "steps",
    name: "Steps",
    category: "Data & Layout",
    description: "Step-by-step workflow progress indicator showing completed and active stages.",
    defaultControls: {},
    props: [
      { name: "model", type: "StepItem[]", description: "Ordered list of workflow steps" },
      {
        name: "activeIndex",
        type: "number",
        defaultValue: "0",
        description: "Zero-based active step index",
      },
    ],
    renderPreview: () => (
      <Steps
        model={[{ label: "Configure" }, { label: "Validate" }, { label: "Deploy" }]}
        activeIndex={1}
      />
    ),
    generateReactCode: () =>
      `<Steps model={[{ label: "Configure" }, { label: "Validate" }, { label: "Deploy" }]} activeIndex={1} />`,
    generateVueCode: () =>
      `<Steps :model="[{ label: 'Configure' }, { label: 'Validate' }, { label: 'Deploy' }]" :active-index="1" />`,
  },
  {
    id: "breadcrumb",
    name: "Breadcrumb",
    category: "Data & Layout",
    description: "Hierarchical navigation trail indicating the current page location.",
    defaultControls: {},
    props: [
      { name: "model", type: "BreadcrumbItem[]", description: "Trail items" },
      { name: "home", type: "BreadcrumbItem", description: "Root home item" },
    ],
    renderPreview: () => (
      <Breadcrumb
        home={{ label: "Home", url: "#home" }}
        model={[{ label: "Components", url: "#components" }, { label: "Breadcrumb" }]}
      />
    ),
    generateReactCode: () =>
      `<Breadcrumb home={{ label: "Home", url: "/" }} model={[{ label: "Components", url: "/components" }, { label: "Breadcrumb" }]} />`,
    generateVueCode: () =>
      `<Breadcrumb :home="{ label: 'Home', url: '/' }" :model="[{ label: 'Components', url: '/components' }, { label: 'Breadcrumb' }]" />`,
  },
  {
    id: "menu",
    name: "Menu",
    category: "Data & Layout",
    description:
      "Accessible inline or popup action menu supporting icons, separators, and keyboard navigation.",
    defaultControls: {},
    props: [
      { name: "model", type: "MenuItem[]", description: "Menu item definitions" },
      {
        name: "popup",
        type: "boolean",
        defaultValue: "false",
        description: "Renders as floating popup menu",
      },
    ],
    renderPreview: () => (
      <div style={{ width: "220px" }}>
        <Menu
          model={[
            { label: "Profile Settings", icon: "user" },
            { label: "Analytics", icon: "chartBar" },
            { separator: true },
            { label: "Sign Out", icon: "signOut" },
          ]}
        />
      </div>
    ),
    generateReactCode: () =>
      `<Menu model={[{ label: "Profile Settings", icon: "user" }, { separator: true }, { label: "Sign Out", icon: "signOut" }]} />`,
    generateVueCode: () =>
      `<Menu :model="[{ label: 'Profile Settings', icon: 'user' }, { separator: true }, { label: 'Sign Out', icon: 'signOut' }]" />`,
  },
  {
    id: "paginator",
    name: "Paginator",
    category: "Data & Layout",
    description: "Page navigation control for stepping through multi-page datasets.",
    defaultControls: {},
    props: [
      {
        name: "first",
        type: "number",
        defaultValue: "0",
        description: "Zero-based index of first record",
      },
      {
        name: "rows",
        type: "number",
        defaultValue: "10",
        description: "Number of records per page",
      },
      {
        name: "totalRecords",
        type: "number",
        defaultValue: "0",
        description: "Total dataset record count",
      },
    ],
    renderPreview: () => <Paginator first={0} rows={10} totalRecords={45} />,
    generateReactCode: () =>
      `<Paginator first={first} rows={10} totalRecords={45} onPageChange={(e) => setFirst(e.first)} />`,
    generateVueCode: () =>
      `<Paginator :first="first" :rows="10" :total-records="45" @page="onPageChange" />`,
  },
  {
    id: "data-table",
    name: "DataTable",
    category: "Data & Layout",
    description: "Sortable, filterable, paginated data table with customizable column templates.",
    defaultControls: {
      disabled: false,
    },
    props: [
      { name: "value", type: "T[]", description: "Data array of row records" },
      {
        name: "stripedRows",
        type: "boolean",
        defaultValue: "false",
        description: "Alternating row backgrounds",
      },
      {
        name: "paginator",
        type: "boolean",
        defaultValue: "false",
        description: "Enables built-in pagination bar",
      },
      { name: "children", type: "ReactNode", description: "Column definitions" },
    ],
    renderPreview: () => (
      <div style={{ width: "100%", overflowX: "auto" }}>
        <DataTable
          value={[
            { id: 1, node: "Worker-01", region: "us-east-1", status: "Running" },
            { id: 2, node: "Worker-02", region: "eu-central-1", status: "Healthy" },
            { id: 3, node: "Worker-03", region: "ap-northeast-1", status: "Running" },
          ]}
          stripedRows
          aria-label="Cluster Nodes"
        >
          <Column field="node" header="Node Name" sortable />
          <Column field="region" header="Region" />
          <Column field="status" header="Status" />
        </DataTable>
      </div>
    ),
    generateReactCode: () =>
      `<DataTable value={nodes} stripedRows aria-label="Cluster Nodes">
  <Column field="node" header="Node Name" sortable />
  <Column field="region" header="Region" />
  <Column field="status" header="Status" />
</DataTable>`,
    generateVueCode: () =>
      `<DataTable :value="nodes" striped-rows aria-label="Cluster Nodes">
  <Column field="node" header="Node Name" sortable />
  <Column field="region" header="Region" />
  <Column field="status" header="Status" />
</DataTable>`,
  },
  {
    id: "column",
    name: "Column",
    category: "Data & Layout",
    description: "Declarative column schema definition used inside DataTable.",
    defaultControls: {
      text: "Node Name",
    },
    props: [
      { name: "field", type: "string", description: "Property path in row data object" },
      { name: "header", type: "string", description: "Column header title" },
      {
        name: "sortable",
        type: "boolean",
        defaultValue: "false",
        description: "Enables interactive column sorting",
      },
      {
        name: "filterable",
        type: "boolean",
        defaultValue: "false",
        description: "Enables column filter popover",
      },
    ],
    renderPreview: (controls) => (
      <div style={{ width: "100%", overflowX: "auto" }}>
        <DataTable value={[{ node: "Primary-01" }]} aria-label="Column Preview">
          <Column field="node" header={controls.text || "Node Name"} sortable />
        </DataTable>
      </div>
    ),
    generateReactCode: (controls) =>
      `<Column field="node" header="${controls.text || "Node Name"}" sortable />`,
    generateVueCode: (controls) =>
      `<Column field="node" header="${controls.text || "Node Name"}" sortable />`,
  },
  {
    id: "dialog",
    name: "Dialog",
    category: "Overlays",
    description:
      "Accessible modal dialog overlay with focus trap, backdrop dismissal, and keyboard escape handling.",
    defaultControls: {
      text: "System Confirmation",
    },
    props: [
      { name: "visible", type: "boolean", defaultValue: "false", description: "Visibility state" },
      { name: "header", type: "string", description: "Dialog title in modal header" },
      { name: "footer", type: "ReactNode", description: "Action buttons in modal footer" },
      {
        name: "onHide",
        type: "() => void",
        description: "Close event triggered on escape or close button",
      },
    ],
    renderPreview: () => (
      <div
        style={{
          padding: "1rem",
          border: "1px dashed var(--hf-border)",
          borderRadius: "var(--hf-radius-md)",
        }}
      >
        <p style={{ margin: "0 0 1rem 0", color: "var(--hf-text-muted)" }}>
          Dialog modals trap focus inside their content container and meet WCAG 2.1 AA overlay
          standards.
        </p>
        <Badge value="WAI-ARIA Dialog Pattern Verified" severity="success" />
      </div>
    ),
    generateReactCode: () =>
      `<Dialog
  visible={visible}
  header="System Confirmation"
  onHide={() => setVisible(false)}
>
  <p>Are you sure you want to deploy these changes to production?</p>
</Dialog>`,
    generateVueCode: () =>
      `<Dialog
  v-model:visible="visible"
  header="System Confirmation"
  @hide="visible = false"
>
  <p>Are you sure you want to deploy these changes to production?</p>
</Dialog>`,
  },
];
