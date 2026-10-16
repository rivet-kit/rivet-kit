import React, { useState } from "react";
import { componentDocs } from "./docRegistry";
import type { ComponentCategory, ComponentDoc, PlaygroundControls } from "./docTypes";
import { Button, Badge } from "@rivet-kit/react";

const categories: ("All" | ComponentCategory)[] = [
  "All",
  "Buttons",
  "Forms",
  "Displays",
  "Overlays",
  "Data & Layout",
];

export const DocsPlayground: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ComponentCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(componentDocs[0].id);
  const [activeCodeTab, setActiveCodeTab] = useState<"react" | "vue">("react");
  const [copied, setCopied] = useState(false);

  // Dynamic playground controls per component
  const currentDoc: ComponentDoc =
    componentDocs.find((doc) => doc.id === selectedId) || componentDocs[0];
  const [controls, setControls] = useState<PlaygroundControls>(currentDoc.defaultControls);

  const handleSelectDoc = (doc: ComponentDoc) => {
    setSelectedId(doc.id);
    setControls(doc.defaultControls);
    setCopied(false);
  };

  const filteredDocs = componentDocs.filter((doc) => {
    const matchesCategory = selectedCategory === "All" || doc.category === selectedCategory;
    const matchesQuery =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const activeSnippet =
    activeCodeTab === "react"
      ? currentDoc.generateReactCode(controls)
      : currentDoc.generateVueCode(controls);

  const handleCopy = () => {
    navigator.clipboard.writeText(activeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="fixture-docs" className="flex flex-col lg:flex-row min-h-[calc(100vh-65px)]">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-72 border-r border-[var(--color-border-subtle,rgba(255,255,255,0.1))] bg-[var(--color-surface,#0c1a10)] p-4 flex flex-col gap-4">
        <div>
          <label
            htmlFor="docs-search"
            className="block text-xs font-semibold uppercase tracking-wider text-[var(--hf-text-muted,#9ca3af)] mb-1"
          >
            Search Components
          </label>
          <input
            id="docs-search"
            type="search"
            placeholder="Filter components..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-1.5 text-sm rounded border border-[var(--color-border-subtle,rgba(255,255,255,0.15))] bg-[var(--color-surface-raised,#122417)] text-[var(--color-text,#e5e7eb)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary,#52b46e)]"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-2 py-1 text-xs rounded transition-colors ${
                selectedCategory === cat
                  ? "bg-[var(--color-primary,#52b46e)] text-black font-semibold"
                  : "bg-[var(--color-surface-raised,#122417)] text-[var(--color-text-subtle,#9ca3af)] hover:bg-[rgba(255,255,255,0.05)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Component List */}
        <div className="flex-1 overflow-y-auto flex flex-col gap-1 mt-2">
          {filteredDocs.map((doc) => {
            const isSelected = doc.id === currentDoc.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => handleSelectDoc(doc)}
                className={`text-left px-3 py-2 rounded flex items-center justify-between transition-colors ${
                  isSelected
                    ? "bg-[var(--color-primary-dim,rgba(82,180,110,0.15))] border-l-2 border-[var(--color-primary,#52b46e)] text-white font-medium"
                    : "text-[var(--color-text-subtle,#9ca3af)] hover:bg-[var(--color-surface-raised,#122417)] hover:text-white"
                }`}
              >
                <span>{doc.name}</span>
                <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-subtle,#9ca3af)] opacity-70">
                  {doc.category}
                </span>
              </button>
            );
          })}
          {filteredDocs.length === 0 && (
            <div className="text-center py-6 text-sm text-[var(--color-text-subtle,#9ca3af)]">
              No matching components found.
            </div>
          )}
        </div>
      </aside>

      {/* Main Documentation Area */}
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto max-w-5xl">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-[var(--color-text,#ffffff)]">
              {currentDoc.name}
            </h1>
            <Badge value={currentDoc.category} severity="info" size="sm" />
          </div>
          <p className="mt-2 text-base text-[var(--hf-text-muted,#9ca3af)]">
            {currentDoc.description}
          </p>
        </header>

        {/* Interactive Playground */}
        <section className="mb-10 rounded-lg border border-[var(--color-border-subtle,rgba(255,255,255,0.1))] bg-[var(--color-surface,#0c1a10)] overflow-hidden">
          <div className="border-b border-[var(--color-border-subtle,rgba(255,255,255,0.1))] p-4 bg-[var(--color-surface-raised,#122417)] flex flex-wrap items-center justify-between gap-4">
            <span className="text-sm font-semibold uppercase tracking-wider text-[var(--color-primary,#52b46e)]">
              Interactive Playground
            </span>

            {/* Dynamic Controls */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              {currentDoc.availableVariants && (
                <div className="flex items-center gap-1.5">
                  <span className="text-[var(--hf-text-muted,#9ca3af)]">Variant:</span>
                  <select
                    value={controls.variant || ""}
                    onChange={(e) => setControls({ ...controls, variant: e.target.value })}
                    className="bg-[var(--color-surface,#0c1a10)] border border-[var(--color-border-subtle,rgba(255,255,255,0.2))] rounded px-2 py-1 text-white"
                  >
                    {currentDoc.availableVariants.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {currentDoc.availableSizes && (
                <div className="flex items-center gap-1.5">
                  <span className="text-[var(--hf-text-muted,#9ca3af)]">Size:</span>
                  <select
                    value={controls.size || "md"}
                    onChange={(e) =>
                      setControls({ ...controls, size: e.target.value as "sm" | "md" | "lg" })
                    }
                    className="bg-[var(--color-surface,#0c1a10)] border border-[var(--color-border-subtle,rgba(255,255,255,0.2))] rounded px-2 py-1 text-white"
                  >
                    {currentDoc.availableSizes.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {currentDoc.hasDisabled && (
                <label className="flex items-center gap-1.5 cursor-pointer text-[var(--hf-text-muted,#9ca3af)]">
                  <input
                    type="checkbox"
                    checked={controls.disabled || false}
                    onChange={(e) => setControls({ ...controls, disabled: e.target.checked })}
                    className="rounded"
                  />
                  <span>Disabled</span>
                </label>
              )}
            </div>
          </div>

          {/* Live Preview Box */}
          <div className="p-8 flex items-center justify-center min-h-[160px] bg-[rgba(0,0,0,0.2)]">
            {currentDoc.renderPreview(controls)}
          </div>
        </section>

        {/* Code Snippets Side-by-Side / Tabbed */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setActiveCodeTab("react")}
                className={`px-3 py-1.5 text-xs font-semibold rounded ${
                  activeCodeTab === "react"
                    ? "bg-[var(--color-primary,#52b46e)] text-black"
                    : "bg-[var(--color-surface-raised,#122417)] text-[var(--color-text-subtle,#9ca3af)] hover:text-white"
                }`}
              >
                React (TSX)
              </button>
              <button
                type="button"
                onClick={() => setActiveCodeTab("vue")}
                className={`px-3 py-1.5 text-xs font-semibold rounded ${
                  activeCodeTab === "vue"
                    ? "bg-[var(--color-primary,#52b46e)] text-black"
                    : "bg-[var(--color-surface-raised,#122417)] text-[var(--color-text-subtle,#9ca3af)] hover:text-white"
                }`}
              >
                Vue 3 (SFC)
              </button>
            </div>

            <Button
              size="sm"
              variant="outlined"
              label={copied ? "Copied!" : "Copy Code"}
              icon="check"
              onClick={handleCopy}
            />
          </div>

          <pre className="p-4 rounded-lg bg-[var(--color-surface-raised,#08110a)] border border-[var(--color-border-subtle,rgba(255,255,255,0.1))] overflow-x-auto text-xs font-mono text-[var(--color-text,#e5e7eb)] leading-relaxed">
            <code>{activeSnippet}</code>
          </pre>
        </section>

        {/* Props Reference Table */}
        <section>
          <h2 className="text-xl font-bold mb-4 text-[var(--color-text,#ffffff)]">
            Props Specification
          </h2>
          <div className="overflow-x-auto border border-[var(--color-border-subtle,rgba(255,255,255,0.1))] rounded-lg">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[var(--color-surface-raised,#122417)] border-b border-[var(--color-border-subtle,rgba(255,255,255,0.1))] text-[var(--color-text-subtle,#9ca3af)]">
                  <th className="p-3 font-semibold">Prop</th>
                  <th className="p-3 font-semibold">Type</th>
                  <th className="p-3 font-semibold">Default</th>
                  <th className="p-3 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border-subtle,rgba(255,255,255,0.05))]">
                {currentDoc.props.map((p) => (
                  <tr key={p.name} className="hover:bg-[rgba(255,255,255,0.02)]">
                    <td className="p-3 font-mono font-medium text-[var(--color-primary,#52b46e)]">
                      {p.name}
                    </td>
                    <td className="p-3 font-mono text-[var(--color-text-subtle,#9ca3af)]">
                      {p.type}
                    </td>
                    <td className="p-3 font-mono text-xs opacity-75">{p.defaultValue || "—"}</td>
                    <td className="p-3 text-[var(--color-text,#d1d5db)]">{p.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};
