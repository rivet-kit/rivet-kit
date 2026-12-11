import React, { useState, useMemo } from "react";
import { DataTable, Column, Tag, InputText } from "@rivet-kit/react";
import { allComponents, getStatusSeverity, type CatalogComponent } from "../data/components";

const CATEGORIES = [
  "All",
  "Application Layout",
  "Form & Input",
  "Data Display",
  "Data Grid",
  "Overlays & Popups",
  "Panels & Disclosure",
  "Feedback",
  "Media & Icons",
];

/**
 * Searchable and filterable catalog of all 48 Rivet Kit universal primitives with Matrix and Use Cases views.
 */
export const CatalogSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");

  const filteredComponents = useMemo(() => {
    return allComponents.filter((comp) => {
      const matchesCategory = selectedCategory === "All" || comp.category === selectedCategory;
      const q = searchTerm.toLowerCase();
      const matchesSearch =
        !q ||
        comp.name.toLowerCase().includes(q) ||
        comp.category.toLowerCase().includes(q) ||
        comp.description.toLowerCase().includes(q) ||
        comp.useCase.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <section id="catalog" className="container py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-3">
          48 Universal Primitives & Multi-Ecosystem Matrix
        </h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
          Explore our complete component ecosystem. Every primitive adheres to the strict
          @rivet-kit/core specification, sharing identical design tokens and accessibility
          contracts.
        </p>
      </div>

      {/* Filter and Search Controls */}
      <div className="max-w-5xl mx-auto mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                selectedCategory === cat
                  ? "bg-emerald-600 text-white border-emerald-500 shadow-md"
                  : "bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-emerald-500/50 hover:text-[var(--text-primary)]"
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & View Toggle */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <InputText
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search primitives & use cases..."
            className="w-full md:w-64 text-xs py-1.5"
          />
          <div className="flex items-center border border-[var(--border-subtle)] rounded-lg overflow-hidden flex-shrink-0">
            <button
              type="button"
              className={`px-2.5 py-1.5 text-xs font-semibold cursor-pointer border-none ${
                viewMode === "table"
                  ? "bg-emerald-600 text-white"
                  : "bg-transparent text-[var(--text-secondary)]"
              }`}
              onClick={() => setViewMode("table")}
              title="Table View"
            >
              Matrix
            </button>
            <button
              type="button"
              className={`px-2.5 py-1.5 text-xs font-semibold cursor-pointer border-none ${
                viewMode === "cards"
                  ? "bg-emerald-600 text-white"
                  : "bg-transparent text-[var(--text-secondary)]"
              }`}
              onClick={() => setViewMode("cards")}
              title="Use Cases View"
            >
              Use Cases
            </button>
          </div>
        </div>
      </div>

      {/* Main Catalog Presentation */}
      <div className="max-w-5xl mx-auto glass-panel p-6">
        {viewMode === "table" ? (
          <DataTable value={filteredComponents} paginator rows={8} stripedRows>
            <Column
              field="name"
              header="Component & Use Case"
              body={(data: CatalogComponent) => (
                <div className="py-1">
                  <div className="font-bold text-[var(--text-primary)] flex items-center gap-2">
                    {data.name}
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--border-subtle)] text-[var(--text-muted)] font-normal">
                      {data.category}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5 max-w-sm line-clamp-1">
                    {data.useCase}
                  </p>
                </div>
              )}
            />
            <Column
              field="react"
              header="React"
              body={(data: CatalogComponent) => (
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
              body={(data: CatalogComponent) => (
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
              body={(data: CatalogComponent) => (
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
              body={(data: CatalogComponent) => (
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
              body={(data: CatalogComponent) => (
                <Tag
                  value={String(data.solid ?? "")}
                  severity={getStatusSeverity(String(data.solid ?? ""))}
                  rounded
                />
              )}
            />
            <Column
              field="rust"
              header="Rust"
              body={(data: CatalogComponent) => (
                <Tag
                  value={String(data.rust ?? "Codegen")}
                  severity={getStatusSeverity(String(data.rust ?? "Codegen"))}
                  rounded
                />
              )}
            />
            <Column
              field="go"
              header="Go"
              body={(data: CatalogComponent) => (
                <Tag
                  value={String(data.go ?? "Codegen")}
                  severity={getStatusSeverity(String(data.go ?? "Codegen"))}
                  rounded
                />
              )}
            />
          </DataTable>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredComponents.map((comp) => (
              <div
                key={comp.name}
                className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-base text-[var(--text-primary)]">{comp.name}</h4>
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    {comp.category}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-main)] mb-3 leading-relaxed">
                  {comp.description}
                </p>
                <div className="pt-2 border-t border-[var(--border-subtle)]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] block mb-1">
                    Primary Use Case:
                  </span>
                  <p className="text-xs text-[var(--text-secondary)] italic">{comp.useCase}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
