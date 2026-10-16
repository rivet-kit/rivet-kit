import {
  Button,
  Card,
  InputText,
  Select,
  StatsCard,
  DataTable,
  Column,
  Badge,
} from "@rivet-kit/react";
import type { ComponentDoc } from "./docTypes";

export const componentDocs: ComponentDoc[] = [
  {
    id: "button",
    name: "Button",
    category: "Buttons",
    description:
      "Interactive button primitive supporting multiple visual variants, sizes, and states.",
    defaultControls: {
      variant: "primary",
      size: "md",
      disabled: false,
      text: "Action Button",
    },
    availableVariants: ["primary", "secondary", "solid", "outlined", "ghost", "danger"],
    availableSizes: ["sm", "md", "lg"],
    hasDisabled: true,
    props: [
      { name: "label", type: "string", description: "Text content displayed within the button" },
      {
        name: "variant",
        type: "'primary' | 'secondary' | 'solid' | 'outlined' | 'ghost' | 'danger'",
        defaultValue: "'primary'",
        description: "Visual style variant",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        defaultValue: "'md'",
        description: "Physical size scale",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Disables interaction and applies muted styling",
      },
      { name: "icon", type: "IconName | string", description: "Optional icon name or SVG path" },
      {
        name: "loading",
        type: "boolean",
        defaultValue: "false",
        description: "Displays a loading spinner indicator",
      },
      { name: "onClick", type: "() => void", description: "Click event handler" },
    ],
    renderPreview: (controls) => (
      <Button
        label={controls.text || "Action Button"}
        variant={
          controls.variant as "primary" | "secondary" | "solid" | "outlined" | "ghost" | "danger"
        }
        size={controls.size}
        disabled={controls.disabled}
      />
    ),
    generateReactCode: (controls) =>
      `<Button
  label="${controls.text || "Action Button"}"
  variant="${controls.variant || "primary"}"
  size="${controls.size || "md"}"${controls.disabled ? "\n  disabled" : ""}
  onClick={() => console.log("Clicked")}
/>`,
    generateVueCode: (controls) =>
      `<Button
  label="${controls.text || "Action Button"}"
  variant="${controls.variant || "primary"}"
  size="${controls.size || "md"}"${controls.disabled ? '\n  :disabled="true"' : ""}
  @click="handleClick"
/>`,
  },
  {
    id: "card",
    name: "Card",
    category: "Displays",
    description:
      "Versatile content container featuring structured title, subtitle, content, and footer slots.",
    defaultControls: {
      variant: "default",
      text: "Card Title",
    },
    props: [
      { name: "title", type: "string", description: "Header title displayed in bold" },
      { name: "subtitle", type: "string", description: "Secondary subtitle text" },
      { name: "footer", type: "ReactNode", description: "Footer content slot" },
      { name: "children", type: "ReactNode", description: "Main card body content" },
    ],
    renderPreview: (controls) => (
      <Card
        title={controls.text || "Overview Card"}
        subtitle="Universal Primitives"
        footer={<Button size="sm" variant="outlined" label="View Details" />}
      >
        <p style={{ margin: "0.5rem 0", color: "var(--hf-text-muted)" }}>
          Card content rendered inside standard surface container with tokenized borders.
        </p>
      </Card>
    ),
    generateReactCode: (controls) =>
      `<Card
  title="${controls.text || "Overview Card"}"
  subtitle="Universal Primitives"
  footer={<Button size="sm" variant="outlined" label="View Details" />}
>
  <p>Card content rendered inside standard surface container.</p>
</Card>`,
    generateVueCode: (controls) =>
      `<Card title="${controls.text || "Overview Card"}" subtitle="Universal Primitives">
  <p>Card content rendered inside standard surface container.</p>
  <template #footer>
    <Button size="sm" variant="outlined" label="View Details" />
  </template>
</Card>`,
  },
  {
    id: "input-text",
    name: "InputText",
    category: "Forms",
    description:
      "Accessible text input field with support for placeholder, disabled state, and error indicators.",
    defaultControls: {
      size: "md",
      disabled: false,
      text: "Sample Input",
    },
    availableSizes: ["sm", "md", "lg"],
    hasDisabled: true,
    props: [
      { name: "value", type: "string", description: "Controlled input value" },
      { name: "placeholder", type: "string", description: "Placeholder hint text" },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Prevents text entry",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        defaultValue: "'md'",
        description: "Height and font size scale",
      },
      { name: "onChange", type: "(e: ChangeEvent) => void", description: "Change callback" },
    ],
    renderPreview: (controls) => (
      <div style={{ maxWidth: "320px", width: "100%" }}>
        <InputText
          placeholder={controls.text || "Enter information..."}
          size={controls.size}
          disabled={controls.disabled}
          aria-label="Demo Input"
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<InputText
  placeholder="${controls.text || "Enter information..."}"
  size="${controls.size || "md"}"${controls.disabled ? "\n  disabled" : ""}
  value={value}
  onChange={(e) => setValue(e.target.value)}
  aria-label="Demo Input"
/>`,
    generateVueCode: (controls) =>
      `<InputText
  v-model="value"
  placeholder="${controls.text || "Enter information..."}"
  size="${controls.size || "md"}"${controls.disabled ? '\n  :disabled="true"' : ""}
  aria-label="Demo Input"
/>`,
  },
  {
    id: "select",
    name: "Select",
    category: "Forms",
    description: "Dropdown select menu allowing users to choose an option from a structured list.",
    defaultControls: {
      size: "md",
      disabled: false,
    },
    availableSizes: ["sm", "md", "lg"],
    hasDisabled: true,
    props: [
      {
        name: "options",
        type: "Array<{ label: string; value: string | number }>",
        description: "Selectable options",
      },
      { name: "value", type: "string | number", description: "Selected option value" },
      { name: "placeholder", type: "string", description: "Default unselected prompt" },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Disables interaction",
      },
      { name: "onChange", type: "(value: any) => void", description: "Selection change handler" },
    ],
    renderPreview: (controls) => (
      <div style={{ maxWidth: "320px", width: "100%" }}>
        <Select
          options={[
            { label: "Production Cluster", value: "prod" },
            { label: "Staging Cluster", value: "stage" },
            { label: "Development", value: "dev" },
          ]}
          placeholder="Select Environment"
          size={controls.size}
          disabled={controls.disabled}
          aria-label="Demo Select"
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<Select
  options={[
    { label: "Production Cluster", value: "prod" },
    { label: "Staging Cluster", value: "stage" },
    { label: "Development", value: "dev" },
  ]}
  placeholder="Select Environment"
  size="${controls.size || "md"}"${controls.disabled ? "\n  disabled" : ""}
  value={selected}
  onChange={(val) => setSelected(val)}
  aria-label="Environment selector"
/>`,
    generateVueCode: (controls) =>
      `<Select
  v-model="selected"
  :options="[
    { label: 'Production Cluster', value: 'prod' },
    { label: 'Staging Cluster', value: 'stage' },
    { label: 'Development', value: 'dev' },
  ]"
  placeholder="Select Environment"
  size="${controls.size || "md"}"${controls.disabled ? '\n  :disabled="true"' : ""}
  aria-label="Environment selector"
/>`,
  },
  {
    id: "stats-card",
    name: "StatsCard",
    category: "Data & Layout",
    description:
      "High-visibility metric KPI card displaying statistical counts, status icons, and trend badges.",
    defaultControls: {
      variant: "blue",
      text: "Active Instances",
    },
    availableVariants: ["blue", "green", "purple", "orange", "red"],
    props: [
      { name: "label", type: "string", description: "Label describing the metric" },
      { name: "value", type: "string | number", description: "Metric value or total" },
      { name: "icon", type: "IconName | string", description: "Accent icon" },
      {
        name: "color",
        type: "'blue' | 'green' | 'purple' | 'orange' | 'red'",
        defaultValue: "'blue'",
        description: "Accent color palette",
      },
      {
        name: "highlight",
        type: "boolean",
        defaultValue: "false",
        description: "Emphasizes the border glow",
      },
    ],
    renderPreview: (controls) => (
      <div style={{ maxWidth: "340px", width: "100%" }}>
        <StatsCard
          label={controls.text || "Active Instances"}
          value="1,429"
          icon="chartBar"
          color={
            controls.variant === "green" ||
            controls.variant === "amber" ||
            controls.variant === "red"
              ? controls.variant
              : "default"
          }
          highlight
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<StatsCard
  label="${controls.text || "Active Instances"}"
  value="1,429"
  icon="chartBar"
  color="${controls.variant || "default"}"
  highlight
/>`,
    generateVueCode: (controls) =>
      `<StatsCard
  label="${controls.text || "Active Instances"}"
  value="1,429"
  icon="chartBar"
  color="${controls.variant || "default"}"
  highlight
/>`,
  },
  {
    id: "data-table",
    name: "DataTable",
    category: "Data & Layout",
    description:
      "Sortable, striped, hoverable data table with support for customizable column headers.",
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
        name: "hoverable",
        type: "boolean",
        defaultValue: "false",
        description: "Row hover highlight state",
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
      `<DataTable value={nodes} striped hoverable aria-label="Cluster Nodes">
  <Column field="node" header="Node Name" sortable />
  <Column field="region" header="Region" />
  <Column field="status" header="Status" />
</DataTable>`,
    generateVueCode: () =>
      `<DataTable :value="nodes" striped hoverable aria-label="Cluster Nodes">
  <Column field="node" header="Node Name" sortable />
  <Column field="region" header="Region" />
  <Column field="status" header="Status" />
</DataTable>`,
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
  footer={
    <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
      <Button label="Cancel" variant="ghost" onClick={() => setVisible(false)} />
      <Button label="Confirm" variant="primary" onClick={handleConfirm} />
    </div>
  }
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
  <template #footer>
    <div style="display: flex; justify-content: flex-end; gap: 0.5rem">
      <Button label="Cancel" variant="ghost" @click="visible = false" />
      <Button label="Confirm" variant="primary" @click="handleConfirm" />
    </div>
  </template>
</Dialog>`,
  },
];
