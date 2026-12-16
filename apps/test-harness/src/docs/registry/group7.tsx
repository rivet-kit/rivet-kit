import { FloatLabel, InputText, Knob, Rating, Slider } from "@rivet-kit/react";
import type { ComponentDoc } from "../docTypes";

/** Component documentation entries (group 7). */
export const group7Docs: ComponentDoc[] = [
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
