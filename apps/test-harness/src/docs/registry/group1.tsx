import { Avatar, Badge, Button, Card, Chip, PremiumBadge, Tag } from "@rivet-kit/react";
import type { ComponentDoc } from "../docTypes";

/** Component documentation entries (group 1). */
export const group1Docs: ComponentDoc[] = [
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
];
