import React from "react";
import {
  DataTable,
  Column,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Accordion,
  AccordionPanel,
  AccordionHeader,
  AccordionContent,
  Tag,
} from "@rivet-kit/react";

interface ComponentRow {
  id: number;
  name: string;
  category: string;
  status: "ready" | "hybrid" | "progress";
}

const tableData: ComponentRow[] = [
  { id: 1, name: "Button", category: "Form", status: "ready" },
  { id: 2, name: "Dialog", category: "Overlay", status: "ready" },
  { id: 3, name: "DataTable", category: "Data", status: "hybrid" },
  { id: 4, name: "Tabs", category: "Navigation", status: "ready" },
  { id: 5, name: "Accordion", category: "Panel", status: "ready" },
];

export const ComplexFixture: React.FC = () => {
  return (
    <div id="fixture-complex" className="flex flex-col gap-10 p-6 max-w-4xl">
      <h2 className="text-2xl font-bold">Complex Primitives Fixture</h2>

      <section>
        <h3 className="text-lg font-semibold mb-3">DataTable with Sorting & Paginator</h3>
        <DataTable value={tableData} paginator rows={3} stripedRows>
          <Column field="name" header="Name" sortable />
          <Column field="category" header="Category" sortable />
          <Column<ComponentRow>
            field="status"
            header="Status"
            body={(row) => (
              <Tag
                value={row.status.toUpperCase()}
                severity={
                  row.status === "ready" ? "success" : row.status === "hybrid" ? "info" : "warn"
                }
                rounded
              />
            )}
          />
        </DataTable>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Compound Tabs</h3>
        <Tabs defaultValue="overview">
          <TabList>
            <Tab value="overview">Overview</Tab>
            <Tab value="specs">Specifications</Tab>
            <Tab value="api">API Reference</Tab>
          </TabList>
          <TabPanels>
            <TabPanel value="overview">
              <p className="p-3 text-sm">Overview content panel.</p>
            </TabPanel>
            <TabPanel value="specs">
              <p className="p-3 text-sm">Technical specifications.</p>
            </TabPanel>
            <TabPanel value="api">
              <p className="p-3 text-sm">API reference docs.</p>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Compound Accordion</h3>
        <Accordion value="item-1">
          <AccordionPanel value="item-1">
            <AccordionHeader>What is Rivet Kit?</AccordionHeader>
            <AccordionContent>
              Universal UI primitive library for React, Vue, Svelte, Astro, and Solid.
            </AccordionContent>
          </AccordionPanel>
          <AccordionPanel value="item-2">
            <AccordionHeader>Does it require Tailwind?</AccordionHeader>
            <AccordionContent>
              No, Rivet Kit uses zero external runtime dependencies and standard tokenized CSS.
            </AccordionContent>
          </AccordionPanel>
        </Accordion>
      </section>
    </div>
  );
};
