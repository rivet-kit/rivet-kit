import {
  Checkbox,
  MultiSelect,
  Password,
  RadioButton,
  Select,
  Textarea,
  ToggleSwitch,
} from "@rivet-kit/react";
import type { ComponentDoc } from "../docTypes";

/** Component documentation entries (group 6). */
export const group6Docs: ComponentDoc[] = [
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
];
