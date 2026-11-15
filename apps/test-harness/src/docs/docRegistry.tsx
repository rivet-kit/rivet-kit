import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionPanel,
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
  Column,
  DataTable,
  DataView,
  Divider,
  Fieldset,
  FloatLabel,
  HfIcon,
  Image,
  InlineMessage,
  InputNumber,
  InputText,
  Knob,
  Menu,
  Message,
  MultiSelect,
  Paginator,
  Panel,
  Password,
  PremiumBadge,
  ProgressBar,
  ProgressSpinner,
  RadioButton,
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
  ToggleSwitch,
  Toolbar,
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
    id: "badge",
    name: "Badge",
    category: "Displays",
    description: "Compact status indicator and numeric counter badge.",
    defaultControls: {
      variant: "info",
      text: "New",
    },
    availableVariants: ["primary", "secondary", "success", "info", "warn", "danger", "contrast"],
    props: [
      { name: "value", type: "string | number", description: "Badge display text or count" },
      {
        name: "severity",
        type: "ComponentSeverity",
        defaultValue: "'info'",
        description: "Semantic color severity",
      },
      {
        name: "dot",
        type: "boolean",
        defaultValue: "false",
        description: "Dot-only indicator mode",
      },
      { name: "pill", type: "boolean", defaultValue: "false", description: "Rounded pill styling" },
    ],
    renderPreview: (controls) => (
      <Badge
        value={controls.text || "New"}
        severity={(controls.variant as "info" | "success" | "warn" | "danger") || "info"}
        pill
      />
    ),
    generateReactCode: (controls) =>
      `<Badge value="${controls.text || "New"}" severity="${controls.variant || "info"}" pill />`,
    generateVueCode: (controls) =>
      `<Badge value="${controls.text || "New"}" severity="${controls.variant || "info"}" pill />`,
  },
  {
    id: "premium-badge",
    name: "PremiumBadge",
    category: "Displays",
    description: "Highlighted tier badge indicating premium or pro feature status.",
    defaultControls: {
      text: "Premium",
    },
    props: [
      {
        name: "isPremium",
        type: "boolean",
        defaultValue: "false",
        description: "Whether premium badge is active",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "'Premium'",
        description: "Custom badge label",
      },
    ],
    renderPreview: (controls) => <PremiumBadge isPremium label={controls.text || "Premium"} />,
    generateReactCode: (controls) =>
      `<PremiumBadge isPremium label="${controls.text || "Premium"}" />`,
    generateVueCode: (controls) =>
      `<PremiumBadge :is-premium="true" label="${controls.text || "Premium"}" />`,
  },
  {
    id: "tag",
    name: "Tag",
    category: "Displays",
    description: "Categorization label supporting semantic severities and rounded pill shape.",
    defaultControls: {
      variant: "success",
      text: "Production",
    },
    availableVariants: ["primary", "secondary", "success", "info", "warn", "danger", "contrast"],
    props: [
      { name: "value", type: "string", description: "Tag text content" },
      {
        name: "severity",
        type: "ComponentSeverity",
        defaultValue: "'info'",
        description: "Color theme",
      },
      {
        name: "rounded",
        type: "boolean",
        defaultValue: "false",
        description: "Rounded pill border",
      },
    ],
    renderPreview: (controls) => (
      <Tag
        value={controls.text || "Production"}
        severity={(controls.variant as "success" | "info" | "warn" | "danger") || "success"}
        rounded
      />
    ),
    generateReactCode: (controls) =>
      `<Tag value="${controls.text || "Production"}" severity="${controls.variant || "success"}" rounded />`,
    generateVueCode: (controls) =>
      `<Tag value="${controls.text || "Production"}" severity="${controls.variant || "success"}" rounded />`,
  },
  {
    id: "chip",
    name: "Chip",
    category: "Displays",
    description: "Compact token representing an entity, filter tag, or removable selection.",
    defaultControls: {
      text: "TypeScript",
    },
    props: [
      { name: "label", type: "string", description: "Chip text label" },
      { name: "icon", type: "IconName | string", description: "Leading icon" },
      {
        name: "removable",
        type: "boolean",
        defaultValue: "false",
        description: "Shows remove button",
      },
      { name: "onRemove", type: "() => void", description: "Remove callback" },
    ],
    renderPreview: (controls) => (
      <Chip label={controls.text || "TypeScript"} icon="tag" removable />
    ),
    generateReactCode: (controls) =>
      `<Chip label="${controls.text || "TypeScript"}" icon="tag" removable onRemove={handleRemove} />`,
    generateVueCode: (controls) =>
      `<Chip label="${controls.text || "TypeScript"}" icon="tag" removable @remove="handleRemove" />`,
  },
  {
    id: "avatar",
    name: "Avatar",
    category: "Displays",
    description: "User or entity representation supporting initials, icons, or profile images.",
    defaultControls: {
      text: "RK",
    },
    props: [
      { name: "label", type: "string", description: "Initials displayed inside avatar" },
      { name: "image", type: "string", description: "Image URL" },
      {
        name: "shape",
        type: "'square' | 'circle'",
        defaultValue: "'circle'",
        description: "Avatar shape",
      },
      {
        name: "size",
        type: "'normal' | 'large' | 'xlarge'",
        defaultValue: "'normal'",
        description: "Avatar scale",
      },
    ],
    renderPreview: (controls) => (
      <Avatar label={controls.text || "RK"} size="large" shape="circle" />
    ),
    generateReactCode: (controls) =>
      `<Avatar label="${controls.text || "RK"}" size="large" shape="circle" />`,
    generateVueCode: (controls) =>
      `<Avatar label="${controls.text || "RK"}" size="large" shape="circle" />`,
  },
  {
    id: "stats-card",
    name: "StatsCard",
    category: "Data & Layout",
    description:
      "High-visibility metric KPI card displaying statistical counts, status icons, and trend badges.",
    defaultControls: {
      variant: "green",
      text: "Active Instances",
    },
    availableVariants: ["default", "green", "amber", "red"],
    props: [
      { name: "label", type: "string", description: "Label describing the metric" },
      { name: "value", type: "string | number", description: "Metric value or total" },
      { name: "icon", type: "IconName | string", description: "Accent icon" },
      {
        name: "color",
        type: "'default' | 'green' | 'amber' | 'red'",
        defaultValue: "'default'",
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
    id: "divider",
    name: "Divider",
    category: "Displays",
    description: "Visual separator for grouping content horizontally or vertically.",
    defaultControls: {
      variant: "solid",
    },
    availableVariants: ["solid", "dashed", "dotted"],
    props: [
      {
        name: "layout",
        type: "'horizontal' | 'vertical'",
        defaultValue: "'horizontal'",
        description: "Orientation",
      },
      {
        name: "type",
        type: "'solid' | 'dashed' | 'dotted'",
        defaultValue: "'solid'",
        description: "Line style",
      },
    ],
    renderPreview: (controls) => (
      <div style={{ width: "100%", maxWidth: "320px" }}>
        <p style={{ margin: 0, fontSize: "0.875rem" }}>Section Above</p>
        <Divider type={(controls.variant as "solid" | "dashed" | "dotted") || "solid"} />
        <p style={{ margin: 0, fontSize: "0.875rem" }}>Section Below</p>
      </div>
    ),
    generateReactCode: (controls) => `<Divider type="${controls.variant || "solid"}" />`,
    generateVueCode: (controls) => `<Divider type="${controls.variant || "solid"}" />`,
  },
  {
    id: "skeleton",
    name: "Skeleton",
    category: "Displays",
    description: "Animated placeholder preview displayed while content is loading.",
    defaultControls: {
      variant: "rectangle",
    },
    availableVariants: ["rectangle", "circle"],
    props: [
      { name: "width", type: "string", defaultValue: "'100%'", description: "Width CSS value" },
      { name: "height", type: "string", defaultValue: "'1rem'", description: "Height CSS value" },
      {
        name: "shape",
        type: "'rectangle' | 'circle'",
        defaultValue: "'rectangle'",
        description: "Shape variant",
      },
    ],
    renderPreview: (controls) => (
      <Skeleton
        width={controls.variant === "circle" ? "3rem" : "200px"}
        height={controls.variant === "circle" ? "3rem" : "1.5rem"}
        shape={(controls.variant as "rectangle" | "circle") || "rectangle"}
      />
    ),
    generateReactCode: (controls) =>
      `<Skeleton width="200px" height="1.5rem" shape="${controls.variant || "rectangle"}" />`,
    generateVueCode: (controls) =>
      `<Skeleton width="200px" height="1.5rem" shape="${controls.variant || "rectangle"}" />`,
  },
  {
    id: "progress-bar",
    name: "ProgressBar",
    category: "Displays",
    description:
      "Process status indicator supporting determinate percentages and indeterminate animations.",
    defaultControls: {
      variant: "determinate",
    },
    availableVariants: ["determinate", "indeterminate"],
    props: [
      {
        name: "value",
        type: "number",
        defaultValue: "0",
        description: "Completion percentage (0-100)",
      },
      {
        name: "showValue",
        type: "boolean",
        defaultValue: "false",
        description: "Renders percentage text",
      },
      {
        name: "mode",
        type: "'determinate' | 'indeterminate'",
        defaultValue: "'determinate'",
        description: "Progress mode",
      },
    ],
    renderPreview: (controls) => (
      <div style={{ width: "100%", maxWidth: "320px" }}>
        <ProgressBar
          value={68}
          showValue
          mode={(controls.variant as "determinate" | "indeterminate") || "determinate"}
          aria-label="Upload progress"
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<ProgressBar value={68} showValue mode="${controls.variant || "determinate"}" aria-label="Upload progress" />`,
    generateVueCode: (controls) =>
      `<ProgressBar :value="68" show-value mode="${controls.variant || "determinate"}" aria-label="Upload progress" />`,
  },
  {
    id: "progress-spinner",
    name: "ProgressSpinner",
    category: "Displays",
    description: "Circular animated loading status indicator.",
    defaultControls: {},
    props: [
      { name: "size", type: "number", defaultValue: "32", description: "Diameter in pixels" },
    ],
    renderPreview: () => <ProgressSpinner size={36} aria-label="Loading content" />,
    generateReactCode: () => `<ProgressSpinner size={36} aria-label="Loading content" />`,
    generateVueCode: () => `<ProgressSpinner :size="36" aria-label="Loading content" />`,
  },
  {
    id: "message",
    name: "Message",
    category: "Displays",
    description: "Banner alert message box for communicating status, warnings, or errors.",
    defaultControls: {
      variant: "info",
      text: "Deployment completed across all edge regions.",
    },
    availableVariants: ["info", "success", "warn", "error", "danger"],
    props: [
      {
        name: "severity",
        type: "'info' | 'success' | 'warn' | 'error' | 'danger'",
        defaultValue: "'info'",
        description: "Alert severity",
      },
      { name: "children", type: "ReactNode", description: "Message content" },
    ],
    renderPreview: (controls) => (
      <Message severity={(controls.variant as "info" | "success" | "warn" | "error") || "info"}>
        {controls.text || "Deployment completed across all edge regions."}
      </Message>
    ),
    generateReactCode: (controls) =>
      `<Message severity="${controls.variant || "info"}">
  ${controls.text || "Deployment completed across all edge regions."}
</Message>`,
    generateVueCode: (controls) =>
      `<Message severity="${controls.variant || "info"}">
  ${controls.text || "Deployment completed across all edge regions."}
</Message>`,
  },
  {
    id: "inline-message",
    name: "InlineMessage",
    category: "Displays",
    description: "Compact inline status feedback message designed for form fields and toolbars.",
    defaultControls: {
      variant: "warn",
      text: "API token expires in 24 hours",
    },
    availableVariants: ["info", "success", "warn", "error", "danger"],
    props: [
      {
        name: "severity",
        type: "'info' | 'success' | 'warn' | 'error' | 'danger'",
        defaultValue: "'info'",
        description: "Inline alert severity",
      },
      { name: "children", type: "ReactNode", description: "Inline message text" },
    ],
    renderPreview: (controls) => (
      <InlineMessage
        severity={(controls.variant as "info" | "success" | "warn" | "error") || "warn"}
      >
        {controls.text || "API token expires in 24 hours"}
      </InlineMessage>
    ),
    generateReactCode: (controls) =>
      `<InlineMessage severity="${controls.variant || "warn"}">${controls.text || "API token expires in 24 hours"}</InlineMessage>`,
    generateVueCode: (controls) =>
      `<InlineMessage severity="${controls.variant || "warn"}">${controls.text || "API token expires in 24 hours"}</InlineMessage>`,
  },
  {
    id: "toast",
    name: "Toast",
    category: "Overlays",
    description: "Timed notification overlay with hover pause/resume and severity styling.",
    defaultControls: {
      variant: "top-right",
    },
    availableVariants: ["top-right", "top-left", "bottom-right", "bottom-left"],
    props: [
      {
        name: "position",
        type: "'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'",
        defaultValue: "'top-right'",
        description: "Viewport corner placement",
      },
    ],
    renderPreview: () => (
      <div style={{ padding: "0.75rem" }}>
        <Badge value="Toast notification queue ready" severity="info" />
      </div>
    ),
    generateReactCode: (controls) => `<Toast position="${controls.variant || "top-right"}" />`,
    generateVueCode: (controls) => `<Toast position="${controls.variant || "top-right"}" />`,
  },
  {
    id: "image",
    name: "Image",
    category: "Displays",
    description: "Responsive image container with optional lightbox preview modal.",
    defaultControls: {
      text: "Rivet Kit Logo",
    },
    props: [
      { name: "src", type: "string", description: "Image source URL" },
      { name: "alt", type: "string", description: "Accessible alternative text" },
      {
        name: "preview",
        type: "boolean",
        defaultValue: "false",
        description: "Enables fullscreen click preview",
      },
    ],
    renderPreview: (controls) => (
      <Image
        src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='80'><rect width='120' height='80' rx='8' fill='%23163a21'/><text x='60' y='45' fill='%2352b46e' font-family='sans-serif' font-size='14' text-anchor='middle'>Rivet</text></svg>"
        alt={controls.text || "Rivet Kit Logo"}
        preview
      />
    ),
    generateReactCode: (controls) =>
      `<Image src="/preview.png" alt="${controls.text || "Rivet Kit Logo"}" preview />`,
    generateVueCode: (controls) =>
      `<Image src="/preview.png" alt="${controls.text || "Rivet Kit Logo"}" preview />`,
  },
  {
    id: "carousel",
    name: "Carousel",
    category: "Displays",
    description: "Touch and button navigable content slider for cycling through item templates.",
    defaultControls: {},
    props: [
      { name: "value", type: "T[]", description: "Array of slide items" },
      {
        name: "numVisible",
        type: "number",
        defaultValue: "1",
        description: "Visible items per page",
      },
      { name: "itemTemplate", type: "(item: T) => ReactNode", description: "Slide item renderer" },
    ],
    renderPreview: () => (
      <div style={{ width: "100%", maxWidth: "360px" }}>
        <Carousel
          value={[{ title: "Zero Runtime Overhead" }, { title: "Multi-Framework Parity" }]}
          itemTemplate={(item) => (
            <div style={{ padding: "1rem", textAlign: "center" }}>{item.title}</div>
          )}
        />
      </div>
    ),
    generateReactCode: () =>
      `<Carousel value={slides} itemTemplate={(slide) => <div>{slide.title}</div>} />`,
    generateVueCode: () =>
      `<Carousel :value="slides">
  <template #item="{ data }">
    <div>{{ data.title }}</div>
  </template>
</Carousel>`,
  },
  {
    id: "timeline",
    name: "Timeline",
    category: "Data & Layout",
    description: "Chronological event sequence display with status markers and connectors.",
    defaultControls: {},
    props: [{ name: "value", type: "TimelineEvent[]", description: "Chronological events list" }],
    renderPreview: () => (
      <Timeline
        value={[
          { status: "Build Triggered", date: "10:00 UTC" },
          { status: "Tests Verified", date: "10:02 UTC" },
        ]}
      />
    ),
    generateReactCode: () =>
      `<Timeline value={[{ status: "Build Triggered", date: "10:00 UTC" }]} />`,
    generateVueCode: () =>
      `<Timeline :value="[{ status: 'Build Triggered', date: '10:00 UTC' }]" />`,
  },
  {
    id: "data-view",
    name: "DataView",
    category: "Data & Layout",
    description:
      "Flexible list or grid layout container for rendering structured data collections.",
    defaultControls: {
      variant: "list",
    },
    availableVariants: ["list", "grid"],
    props: [
      { name: "value", type: "T[]", description: "Collection of data records" },
      {
        name: "layout",
        type: "'list' | 'grid'",
        defaultValue: "'list'",
        description: "Presentation layout mode",
      },
      { name: "itemTemplate", type: "(item: T) => ReactNode", description: "Custom item template" },
    ],
    renderPreview: (controls) => (
      <div style={{ width: "100%", maxWidth: "360px" }}>
        <DataView
          value={[
            { id: 1, name: "Edge Worker Alpha" },
            { id: 2, name: "Edge Worker Beta" },
          ]}
          layout={(controls.variant as "list" | "grid") || "list"}
          itemTemplate={(item) => <div style={{ padding: "0.5rem" }}>{item.name}</div>}
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<DataView value={items} layout="${controls.variant || "list"}" itemTemplate={(item) => <div>{item.name}</div>} />`,
    generateVueCode: (controls) =>
      `<DataView :value="items" layout="${controls.variant || "list"}">
  <template #item="{ item }">
    <div>{{ item.name }}</div>
  </template>
</DataView>`,
  },
  {
    id: "panel",
    name: "Panel",
    category: "Data & Layout",
    description: "Titled content grouping container with optional collapsible toggle control.",
    defaultControls: {
      text: "Runtime Diagnostics",
    },
    props: [
      { name: "header", type: "string", description: "Panel header title" },
      {
        name: "toggleable",
        type: "boolean",
        defaultValue: "false",
        description: "Allows collapsing the panel body",
      },
      {
        name: "collapsed",
        type: "boolean",
        defaultValue: "false",
        description: "Controlled collapsed state",
      },
    ],
    renderPreview: (controls) => (
      <div style={{ width: "100%", maxWidth: "380px" }}>
        <Panel header={controls.text || "Runtime Diagnostics"} toggleable>
          <p style={{ margin: 0, fontSize: "0.875rem" }}>All systems nominal (99.98% uptime).</p>
        </Panel>
      </div>
    ),
    generateReactCode: (controls) =>
      `<Panel header="${controls.text || "Runtime Diagnostics"}" toggleable>
  <p>All systems nominal.</p>
</Panel>`,
    generateVueCode: (controls) =>
      `<Panel header="${controls.text || "Runtime Diagnostics"}" toggleable>
  <p>All systems nominal.</p>
</Panel>`,
  },
  {
    id: "fieldset",
    name: "Fieldset",
    category: "Data & Layout",
    description: "Semantic fieldset grouping with legend caption and optional collapse behavior.",
    defaultControls: {
      text: "Security Settings",
    },
    props: [
      { name: "legend", type: "string", description: "Fieldset legend caption" },
      {
        name: "toggleable",
        type: "boolean",
        defaultValue: "false",
        description: "Enables legend click collapse",
      },
    ],
    renderPreview: (controls) => (
      <div style={{ width: "100%", maxWidth: "380px" }}>
        <Fieldset legend={controls.text || "Security Settings"} toggleable>
          <p style={{ margin: 0, fontSize: "0.875rem" }}>Zero-trust mTLS certificates enabled.</p>
        </Fieldset>
      </div>
    ),
    generateReactCode: (controls) =>
      `<Fieldset legend="${controls.text || "Security Settings"}" toggleable>
  <p>Zero-trust mTLS certificates enabled.</p>
</Fieldset>`,
    generateVueCode: (controls) =>
      `<Fieldset legend="${controls.text || "Security Settings"}" toggleable>
  <p>Zero-trust mTLS certificates enabled.</p>
</Fieldset>`,
  },
  {
    id: "toolbar",
    name: "Toolbar",
    category: "Data & Layout",
    description: "Horizontal action bar with dedicated start, center, and end content slots.",
    defaultControls: {},
    props: [
      { name: "start", type: "ReactNode", description: "Leading toolbar items" },
      { name: "center", type: "ReactNode", description: "Centered toolbar items" },
      { name: "end", type: "ReactNode", description: "Trailing toolbar items" },
    ],
    renderPreview: () => (
      <div style={{ width: "100%" }}>
        <Toolbar
          start={<Button size="sm" label="New" />}
          center={<span>Workspace</span>}
          end={<Button size="sm" variant="outlined" label="Export" />}
        />
      </div>
    ),
    generateReactCode: () =>
      `<Toolbar
  start={<Button size="sm" label="New" />}
  center={<span>Workspace</span>}
  end={<Button size="sm" variant="outlined" label="Export" />}
/>`,
    generateVueCode: () =>
      `<Toolbar>
  <template #start><Button size="sm" label="New" /></template>
  <template #center><span>Workspace</span></template>
  <template #end><Button size="sm" variant="outlined" label="Export" /></template>
</Toolbar>`,
  },
  {
    id: "accordion",
    name: "Accordion",
    category: "Data & Layout",
    description: "Vertically stacked collapsible panels with full WAI-ARIA keyboard navigation.",
    defaultControls: {},
    props: [
      { name: "value", type: "string | string[] | null", description: "Active panel value(s)" },
      {
        name: "multiple",
        type: "boolean",
        defaultValue: "false",
        description: "Allows multiple panels open simultaneously",
      },
    ],
    renderPreview: () => (
      <div style={{ width: "100%", maxWidth: "420px" }}>
        <Accordion value="faq-1">
          <AccordionPanel value="faq-1">
            <AccordionHeader>Zero-Tailwind Architecture</AccordionHeader>
            <AccordionContent>
              Uses pure CSS custom properties and semantic BEM classes.
            </AccordionContent>
          </AccordionPanel>
          <AccordionPanel value="faq-2">
            <AccordionHeader>Framework Adapters</AccordionHeader>
            <AccordionContent>
              Supports React, Vue 3, Svelte 5, Astro, and SolidJS.
            </AccordionContent>
          </AccordionPanel>
        </Accordion>
      </div>
    ),
    generateReactCode: () =>
      `<Accordion value="faq-1">
  <AccordionPanel value="faq-1">
    <AccordionHeader>Zero-Tailwind Architecture</AccordionHeader>
    <AccordionContent>Uses pure CSS custom properties.</AccordionContent>
  </AccordionPanel>
</Accordion>`,
    generateVueCode: () =>
      `<Accordion value="faq-1">
  <AccordionPanel value="faq-1">
    <AccordionHeader>Zero-Tailwind Architecture</AccordionHeader>
    <AccordionContent>Uses pure CSS custom properties.</AccordionContent>
  </AccordionPanel>
</Accordion>`,
  },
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
  {
    id: "drawer",
    name: "Drawer",
    category: "Overlays",
    description:
      "Slide-over side panel overlay with focus trapping, scroll locking, and Escape dismissal.",
    defaultControls: {
      variant: "right",
      text: "Inspector Drawer",
    },
    availableVariants: ["left", "right", "top", "bottom"],
    props: [
      {
        name: "visible",
        type: "boolean",
        defaultValue: "false",
        description: "Controls drawer visibility",
      },
      {
        name: "position",
        type: "'left' | 'right' | 'top' | 'bottom'",
        defaultValue: "'left'",
        description: "Edge anchor position",
      },
      { name: "header", type: "string", description: "Drawer title header" },
      { name: "onHide", type: "() => void", description: "Close handler" },
    ],
    renderPreview: () => (
      <div
        style={{
          padding: "1rem",
          border: "1px dashed var(--hf-border)",
          borderRadius: "var(--hf-radius-md)",
        }}
      >
        <Badge value="Slide-Out Drawer Ready" severity="info" />
      </div>
    ),
    generateReactCode: (controls) =>
      `<Drawer visible={open} position="${controls.variant || "right"}" header="${controls.text || "Inspector Drawer"}" onHide={() => setOpen(false)}>
  <p>Drawer panel content</p>
</Drawer>`,
    generateVueCode: (controls) =>
      `<Drawer v-model:visible="open" position="${controls.variant || "right"}" header="${controls.text || "Inspector Drawer"}">
  <p>Drawer panel content</p>
</Drawer>`,
  },
  {
    id: "app-navbar",
    name: "AppNavbar",
    category: "Data & Layout",
    description:
      "Responsive application navigation header with brand identity, navigation links, locale selector, and mobile drawer.",
    defaultControls: {
      text: "Rivet Cloud",
    },
    props: [
      {
        name: "brandName",
        type: "string",
        defaultValue: "'Rivet'",
        description: "Application brand title",
      },
      { name: "links", type: "AppNavbarLink[]", description: "Navigation links" },
      { name: "locale", type: "string", description: "Active locale code" },
      { name: "localeOptions", type: "AppNavbarLocaleOption[]", description: "Available locales" },
    ],
    renderPreview: (controls) => (
      <div style={{ width: "100%" }}>
        <AppNavbar
          homeTo="#home"
          brandName={controls.text || "Rivet Cloud"}
          links={[
            { label: "Dashboard", href: "#dashboard", active: true },
            { label: "Deployments", href: "#deployments" },
          ]}
          locale="en"
          localeOptions={[
            { label: "EN", value: "en" },
            { label: "DE", value: "de" },
          ]}
          localeAriaLabel="Select Language"
          themeIcon="sun"
          themeLabel="Toggle Theme"
          menuOpenLabel="Open Navigation Menu"
          menuCloseLabel="Close Navigation Menu"
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<AppNavbar
  brandName="${controls.text || "Rivet Cloud"}"
  links={[{ label: "Dashboard", href: "/dashboard", active: true }]}
  locale="en"
  localeOptions={[{ label: "EN", value: "en" }]}
  localeAriaLabel="Select Language"
  themeIcon="sun"
  themeLabel="Toggle Theme"
  menuOpenLabel="Open Navigation Menu"
  menuCloseLabel="Close Navigation Menu"
/>`,
    generateVueCode: (controls) =>
      `<AppNavbar
  brand-name="${controls.text || "Rivet Cloud"}"
  :links="[{ label: 'Dashboard', href: '/dashboard', active: true }]"
  locale="en"
  :locale-options="[{ label: 'EN', value: 'en' }]"
  locale-aria-label="Select Language"
  theme-icon="sun"
  theme-label="Toggle Theme"
  menu-open-label="Open Navigation Menu"
  menu-close-label="Close Navigation Menu"
/>`,
  },
  {
    id: "app-footer",
    name: "AppFooter",
    category: "Data & Layout",
    description:
      "Structured application footer with multi-column navigation links, newsletter signup, and social links.",
    defaultControls: {
      text: "Rivet Kit",
    },
    props: [
      { name: "appName", type: "string", description: "Application brand name" },
      { name: "tagline", type: "string", description: "Brand tagline description" },
      { name: "columns", type: "AppFooterColumn[]", description: "Footer link columns" },
    ],
    renderPreview: (controls) => (
      <div style={{ width: "100%" }}>
        <AppFooter
          appName={controls.text || "Rivet Kit"}
          tagline="Universal Design System & UI Primitives"
          columns={[
            {
              title: "Platform",
              links: [
                { label: "Components", onSelect: () => {} },
                { label: "Design Tokens", onSelect: () => {} },
              ],
            },
          ]}
          newsletterTitle="Release Updates"
          newsletterPlaceholder="developer@example.com"
          newsletterCta="Subscribe"
          newsletterSubmittingLabel="Subscribing..."
          newsletterEmail=""
          copyrightText="© 2026 Rivet Kit"
          socialInstagramLabel="Instagram"
          socialGithubLabel="GitHub"
          appVersion="1.0.0"
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<AppFooter
  appName="${controls.text || "Rivet Kit"}"
  tagline="Universal Design System"
  columns={[{ title: "Platform", links: [{ label: "Components" }] }]}
  newsletterTitle="Release Updates"
  newsletterPlaceholder="developer@example.com"
  newsletterCta="Subscribe"
  copyrightText="© 2026 Rivet Kit"
  socialInstagramLabel="Instagram"
  socialGithubLabel="GitHub"
/>`,
    generateVueCode: (controls) =>
      `<AppFooter
  app-name="${controls.text || "Rivet Kit"}"
  tagline="Universal Design System"
  :columns="[{ title: 'Platform', links: [{ label: 'Components' }] }]"
  newsletter-title="Release Updates"
  newsletter-placeholder="developer@example.com"
  newsletter-cta="Subscribe"
  copyright-text="© 2026 Rivet Kit"
  social-instagram-label="Instagram"
  social-github-label="GitHub"
/>`,
  },
  {
    id: "hf-icon",
    name: "HfIcon",
    category: "Displays",
    description:
      "Zero-dependency SVG icon renderer supporting 48 built-in glyphs, semantic tokens, and external SVG paths.",
    defaultControls: {
      variant: "sun",
    },
    availableVariants: ["sun", "moon", "check", "search", "user", "chartBar", "sparkles", "shield"],
    props: [
      {
        name: "name",
        type: "IconName | string",
        description: "Built-in glyph name or custom SVG path",
      },
      { name: "token", type: "IconToken", description: "Semantic icon token" },
      {
        name: "size",
        type: "number | string",
        defaultValue: "20",
        description: "Width and height in px or CSS units",
      },
    ],
    renderPreview: (controls) => (
      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <HfIcon name={(controls.variant as "sun") || "sun"} size={28} />
      </div>
    ),
    generateReactCode: (controls) => `<HfIcon name="${controls.variant || "sun"}" size={28} />`,
    generateVueCode: (controls) => `<HfIcon name="${controls.variant || "sun"}" :size="28" />`,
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
    id: "input-number",
    name: "InputNumber",
    category: "Forms",
    description: "Numeric input field with min, max, and step validation.",
    defaultControls: {
      disabled: false,
    },
    hasDisabled: true,
    props: [
      { name: "value", type: "number", description: "Numeric value" },
      { name: "min", type: "number", description: "Minimum allowed value" },
      { name: "max", type: "number", description: "Maximum allowed value" },
      { name: "step", type: "number", defaultValue: "1", description: "Increment step" },
    ],
    renderPreview: (controls) => (
      <div style={{ maxWidth: "240px", width: "100%" }}>
        <InputNumber
          value={42}
          min={0}
          max={100}
          disabled={controls.disabled}
          aria-label="Numeric Quantity"
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<InputNumber value={count} min={0} max={100}${controls.disabled ? " disabled" : ""} onChange={setCount} aria-label="Numeric Quantity" />`,
    generateVueCode: (controls) =>
      `<InputNumber v-model="count" :min="0" :max="100"${controls.disabled ? ' :disabled="true"' : ""} aria-label="Numeric Quantity" />`,
  },
  {
    id: "password",
    name: "Password",
    category: "Forms",
    description: "Password input field with interactive show/hide mask toggle button.",
    defaultControls: {
      disabled: false,
      text: "Enter password",
    },
    hasDisabled: true,
    props: [
      { name: "value", type: "string", description: "Password string value" },
      {
        name: "toggleMask",
        type: "boolean",
        defaultValue: "true",
        description: "Shows eye visibility toggle button",
      },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables input" },
    ],
    renderPreview: (controls) => (
      <div style={{ maxWidth: "320px", width: "100%" }}>
        <Password
          placeholder={controls.text || "Enter password"}
          disabled={controls.disabled}
          aria-label="Account Password"
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<Password placeholder="${controls.text || "Enter password"}"${controls.disabled ? " disabled" : ""} aria-label="Account Password" />`,
    generateVueCode: (controls) =>
      `<Password v-model="password" placeholder="${controls.text || "Enter password"}"${controls.disabled ? ' :disabled="true"' : ""} aria-label="Account Password" />`,
  },
  {
    id: "textarea",
    name: "Textarea",
    category: "Forms",
    description: "Multi-line text input area with configurable row height and validation styling.",
    defaultControls: {
      disabled: false,
      text: "Add deployment notes...",
    },
    hasDisabled: true,
    props: [
      { name: "rows", type: "number", defaultValue: "3", description: "Visible text lines" },
      { name: "placeholder", type: "string", description: "Placeholder text" },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables editing" },
    ],
    renderPreview: (controls) => (
      <div style={{ maxWidth: "360px", width: "100%" }}>
        <Textarea
          rows={3}
          placeholder={controls.text || "Add deployment notes..."}
          disabled={controls.disabled}
          aria-label="Deployment Notes"
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<Textarea rows={3} placeholder="${controls.text || "Add deployment notes..."}"${controls.disabled ? " disabled" : ""} aria-label="Deployment Notes" />`,
    generateVueCode: (controls) =>
      `<Textarea v-model="notes" :rows="3" placeholder="${controls.text || "Add deployment notes..."}"${controls.disabled ? ' :disabled="true"' : ""} aria-label="Deployment Notes" />`,
  },
  {
    id: "checkbox",
    name: "Checkbox",
    category: "Forms",
    description: "Boolean checkbox input control for agreements and multi-option toggles.",
    defaultControls: {
      disabled: false,
    },
    hasDisabled: true,
    props: [
      { name: "checked", type: "boolean", defaultValue: "false", description: "Checked state" },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Disables interaction",
      },
      { name: "onChange", type: "(checked: boolean) => void", description: "Change handler" },
    ],
    renderPreview: (controls) => (
      <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
        <Checkbox
          checked
          disabled={controls.disabled}
          onChange={() => {}}
          aria-label="Enable telemetry"
        />
        <span>Enable telemetry</span>
      </label>
    ),
    generateReactCode: (controls) =>
      `<Checkbox checked={enabled}${controls.disabled ? " disabled" : ""} onChange={setEnabled} aria-label="Enable telemetry" />`,
    generateVueCode: (controls) =>
      `<Checkbox v-model="enabled"${controls.disabled ? ' :disabled="true"' : ""} aria-label="Enable telemetry" />`,
  },
  {
    id: "radio-button",
    name: "RadioButton",
    category: "Forms",
    description: "Single-choice radio button input for mutually exclusive option groups.",
    defaultControls: {
      disabled: false,
    },
    hasDisabled: true,
    props: [
      { name: "value", type: "string | number", description: "Option value" },
      { name: "checked", type: "boolean", defaultValue: "false", description: "Selected state" },
      { name: "name", type: "string", description: "Radio group name" },
    ],
    renderPreview: (controls) => (
      <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
        <RadioButton
          name="tier"
          value="pro"
          checked
          disabled={controls.disabled}
          onChange={() => {}}
          aria-label="Pro Tier"
        />
        <span>Pro Tier</span>
      </label>
    ),
    generateReactCode: (controls) =>
      `<RadioButton name="tier" value="pro" checked={tier === "pro"}${controls.disabled ? " disabled" : ""} onChange={setTier} aria-label="Pro Tier" />`,
    generateVueCode: (controls) =>
      `<RadioButton v-model="tier" name="tier" value="pro"${controls.disabled ? ' :disabled="true"' : ""} aria-label="Pro Tier" />`,
  },
  {
    id: "toggle-switch",
    name: "ToggleSwitch",
    category: "Forms",
    description: "Accessible WAI-ARIA switch control for instant binary settings.",
    defaultControls: {
      disabled: false,
    },
    hasDisabled: true,
    props: [
      {
        name: "checked",
        type: "boolean",
        defaultValue: "false",
        description: "Switch active state",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Disables toggling",
      },
      { name: "onChange", type: "(checked: boolean) => void", description: "Toggle callback" },
    ],
    renderPreview: (controls) => (
      <ToggleSwitch
        checked
        disabled={controls.disabled}
        onChange={() => {}}
        aria-label="Automatic Failover"
      />
    ),
    generateReactCode: (controls) =>
      `<ToggleSwitch checked={failover}${controls.disabled ? " disabled" : ""} onChange={setFailover} aria-label="Automatic Failover" />`,
    generateVueCode: (controls) =>
      `<ToggleSwitch v-model="failover"${controls.disabled ? ' :disabled="true"' : ""} aria-label="Automatic Failover" />`,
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
      {
        name: "onChange",
        type: "(value: string) => void",
        description: "Selection change handler",
      },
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
    id: "multi-select",
    name: "MultiSelect",
    category: "Forms",
    description: "Multi-option dropdown selector with removable chip tags and keyboard navigation.",
    defaultControls: {
      disabled: false,
    },
    hasDisabled: true,
    props: [
      { name: "options", type: "SelectOption[]", description: "Available options list" },
      { name: "value", type: "string[]", description: "Array of selected option values" },
      { name: "placeholder", type: "string", description: "Placeholder text when empty" },
    ],
    renderPreview: (controls) => (
      <div style={{ maxWidth: "320px", width: "100%" }}>
        <MultiSelect
          options={[
            { label: "React", value: "react" },
            { label: "Vue 3", value: "vue" },
            { label: "Svelte 5", value: "svelte" },
          ]}
          value={["react"]}
          disabled={controls.disabled}
          aria-label="Target Frameworks"
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<MultiSelect
  options={[{ label: "React", value: "react" }, { label: "Vue 3", value: "vue" }]}
  value={selected}
  onChange={setSelected}${controls.disabled ? "\n  disabled" : ""}
  aria-label="Target Frameworks"
/>`,
    generateVueCode: (controls) =>
      `<MultiSelect
  v-model="selected"
  :options="[{ label: 'React', value: 'react' }, { label: 'Vue 3', value: 'vue' }]"${controls.disabled ? '\n  :disabled="true"' : ""}
  aria-label="Target Frameworks"
/>`,
  },
  {
    id: "slider",
    name: "Slider",
    category: "Forms",
    description: "Range slider input supporting keyboard Home/End shortcuts and step increments.",
    defaultControls: {
      disabled: false,
    },
    hasDisabled: true,
    props: [
      { name: "value", type: "number", defaultValue: "0", description: "Current slider value" },
      { name: "min", type: "number", defaultValue: "0", description: "Minimum value" },
      { name: "max", type: "number", defaultValue: "100", description: "Maximum value" },
      { name: "step", type: "number", defaultValue: "1", description: "Step increment" },
    ],
    renderPreview: (controls) => (
      <div style={{ maxWidth: "320px", width: "100%" }}>
        <Slider
          value={65}
          min={0}
          max={100}
          disabled={controls.disabled}
          aria-label="CPU Allocation Percentage"
        />
      </div>
    ),
    generateReactCode: (controls) =>
      `<Slider value={cpu} min={0} max={100}${controls.disabled ? " disabled" : ""} onChange={setCpu} aria-label="CPU Allocation Percentage" />`,
    generateVueCode: (controls) =>
      `<Slider v-model="cpu" :min="0" :max="100"${controls.disabled ? ' :disabled="true"' : ""} aria-label="CPU Allocation Percentage" />`,
  },
  {
    id: "knob",
    name: "Knob",
    category: "Forms",
    description: "Circular SVG dial gauge displaying a numeric value within a min/max range.",
    defaultControls: {},
    props: [
      { name: "value", type: "number", defaultValue: "0", description: "Current dial value" },
      { name: "min", type: "number", defaultValue: "0", description: "Minimum range value" },
      { name: "max", type: "number", defaultValue: "100", description: "Maximum range value" },
      {
        name: "size",
        type: "number",
        defaultValue: "100",
        description: "SVG width and height in pixels",
      },
    ],
    renderPreview: () => <Knob value={72} min={0} max={100} size={88} />,
    generateReactCode: () => `<Knob value={72} min={0} max={100} size={88} />`,
    generateVueCode: () => `<Knob :value="72" :min="0" :max="100" :size="88" />`,
  },
  {
    id: "rating",
    name: "Rating",
    category: "Forms",
    description: "Accessible star rating selector with keyboard arrow navigation.",
    defaultControls: {
      disabled: false,
    },
    hasDisabled: true,
    props: [
      { name: "value", type: "number", defaultValue: "0", description: "Selected star count" },
      { name: "stars", type: "number", defaultValue: "5", description: "Total stars displayed" },
      {
        name: "readonly",
        type: "boolean",
        defaultValue: "false",
        description: "Prevents modification",
      },
    ],
    renderPreview: (controls) => <Rating value={4} stars={5} disabled={controls.disabled} />,
    generateReactCode: (controls) =>
      `<Rating value={rating} stars={5}${controls.disabled ? " disabled" : ""} onChange={setRating} />`,
    generateVueCode: (controls) =>
      `<Rating v-model="rating" :stars="5"${controls.disabled ? ' :disabled="true"' : ""} />`,
  },
  {
    id: "float-label",
    name: "FloatLabel",
    category: "Forms",
    description:
      "Floating label wrapper that animates its label when the child input is focused or populated.",
    defaultControls: {
      text: "Cluster Name",
    },
    props: [
      {
        name: "children",
        type: "ReactNode",
        description: "Input element paired with a label element",
      },
    ],
    renderPreview: (controls) => (
      <FloatLabel>
        <InputText id="float-cluster-input" defaultValue="us-east-prod" />
        <label htmlFor="float-cluster-input">{controls.text || "Cluster Name"}</label>
      </FloatLabel>
    ),
    generateReactCode: (controls) =>
      `<FloatLabel>
  <InputText id="cluster-name" value={name} onChange={(e) => setName(e.target.value)} />
  <label htmlFor="cluster-name">${controls.text || "Cluster Name"}</label>
</FloatLabel>`,
    generateVueCode: (controls) =>
      `<FloatLabel>
  <InputText id="cluster-name" v-model="name" />
  <label for="cluster-name">${controls.text || "Cluster Name"}</label>
</FloatLabel>`,
  },
];
