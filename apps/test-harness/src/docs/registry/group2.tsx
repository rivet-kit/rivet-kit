import {
  Badge,
  Divider,
  InlineMessage,
  Message,
  ProgressBar,
  ProgressSpinner,
  Skeleton,
  StatsCard,
} from "@rivet-kit/react";
import type { ComponentDoc } from "../docTypes";

/** Component documentation entries (group 2). */
export const group2Docs: ComponentDoc[] = [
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
];
