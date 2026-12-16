import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionPanel,
  Button,
  Carousel,
  DataView,
  Fieldset,
  Image,
  Panel,
  Timeline,
  Toolbar,
} from "@rivet-kit/react";
import type { ComponentDoc } from "../docTypes";

/** Component documentation entries (group 3). */
export const group3Docs: ComponentDoc[] = [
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
];
