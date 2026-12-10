import React, { useState } from "react";
import { DataTable, Column, MultiSelect, Slider } from "@rivet-kit/react";

const TEN_OPTIONS = Array.from({ length: 10 }, (_, idx) => ({
  label: `Option ${idx + 1}`,
  value: `opt-${idx + 1}`,
}));

const TABLE_ROWS = [
  {
    id: 1,
    name: "Lavender",
    tempLabel: "130-160 °C",
    minTemp: 130,
    moods: ["relaxing", "calming"],
  },
];

const SORT_ROWS = [
  { id: 1, name: "Item 10", minTemp: 130, moods: ["a", "b"] },
  { id: 2, name: "Item 2", minTemp: 95, moods: ["a"] },
  { id: 3, name: "Item 3", minTemp: 180, moods: ["a", "b", "c"] },
];

export const DataControlsFixture: React.FC = () => {
  const [filterSelection, setFilterSelection] = useState<string[]>([]);
  const [cardSelection, setCardSelection] = useState<string[]>(["opt-1"]);
  const [tempRange, setTempRange] = useState<[number, number]>([140, 215]);

  return (
    <div id="fixture-data-controls" className="flex flex-col gap-10 p-6 max-w-4xl">
      <h2 className="text-2xl font-bold">Data Controls Verification Fixture</h2>

      <section>
        <h3 className="text-lg font-semibold mb-3">
          1-Row DataTable with Portalled Filter Popover
        </h3>
        <DataTable value={TABLE_ROWS} data-testid="single-row-table">
          <Column field="name" header="Herb" sortable />
          <Column field="moods" header="Moods" />
          <Column
            field="tempLabel"
            sortField="minTemp"
            header="Filter"
            filter={
              <div data-testid="table-filter-content">
                <MultiSelect
                  aria-label="Filter options"
                  options={TEN_OPTIONS}
                  value={filterSelection}
                  onChange={setFilterSelection}
                  placeholder="Pick filter options"
                  showClear
                />
              </div>
            }
          />
        </DataTable>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">MultiSelect Inside overflow:hidden Card</h3>
        <div
          data-testid="clipping-card"
          style={{
            overflow: "hidden",
            height: "84px",
            border: "1px solid var(--color-border-default)",
            borderRadius: "0.75rem",
            padding: "1rem",
          }}
        >
          <MultiSelect
            aria-label="Clipped card multiselect"
            options={TEN_OPTIONS}
            value={cardSelection}
            onChange={setCardSelection}
            display="chip"
            showClear
          />
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">
          Range Slider ({tempRange[0]}–{tempRange[1]} °C)
        </h3>
        <div style={{ maxWidth: "360px" }} data-testid="range-slider-wrap">
          <Slider
            range
            min={100}
            max={250}
            value={tempRange}
            onChange={setTempRange}
            minAriaLabel="Minimum temperature"
            maxAriaLabel="Maximum temperature"
            minAriaValueText={`${tempRange[0]} °C`}
            maxAriaValueText={`${tempRange[1]} °C`}
          />
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Keyboard-Sortable DataTable</h3>
        <div data-testid="sortable-table-wrap">
          <DataTable value={SORT_ROWS}>
            <Column field="name" header="Name" sortable />
            <Column field="minTemp" header="Min Temp" sortable />
            <Column field="moods" header="Moods" />
          </DataTable>
        </div>
      </section>
    </div>
  );
};
