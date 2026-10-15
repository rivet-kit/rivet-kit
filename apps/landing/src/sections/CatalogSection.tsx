import React from "react";
import { DataTable, Column, Tag } from "@rivet-kit/react";
import { sampleComponents, getStatusSeverity } from "../data/components";

export const CatalogSection: React.FC = () => {
  return (
    <section id="catalog" className="container py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">45+ Universal Primitives in Action</h2>
        <p className="text-[var(--text-secondary)] max-w-xl mx-auto">
          Live DataTable component rendering our multi-framework support matrix across all 5
          adapters.
        </p>
      </div>

      <div className="max-w-5xl mx-auto glass-panel p-6">
        <DataTable value={sampleComponents} paginator rows={5} stripedRows>
          <Column field="name" header="Component Name" sortable />
          <Column field="category" header="Category" sortable />
          <Column
            field="react"
            header="React"
            body={(data) => (
              <Tag
                value={String(data.react ?? "")}
                severity={getStatusSeverity(String(data.react ?? ""))}
                rounded
              />
            )}
          />
          <Column
            field="vue"
            header="Vue 3"
            body={(data) => (
              <Tag
                value={String(data.vue ?? "")}
                severity={getStatusSeverity(String(data.vue ?? ""))}
                rounded
              />
            )}
          />
          <Column
            field="astro"
            header="Astro"
            body={(data) => (
              <Tag
                value={String(data.astro ?? "")}
                severity={getStatusSeverity(String(data.astro ?? ""))}
                rounded
              />
            )}
          />
          <Column
            field="svelte"
            header="Svelte"
            body={(data) => (
              <Tag
                value={String(data.svelte ?? "")}
                severity={getStatusSeverity(String(data.svelte ?? ""))}
                rounded
              />
            )}
          />
          <Column
            field="solid"
            header="Solid"
            body={(data) => (
              <Tag
                value={String(data.solid ?? "")}
                severity={getStatusSeverity(String(data.solid ?? ""))}
                rounded
              />
            )}
          />
        </DataTable>
      </div>
    </section>
  );
};
