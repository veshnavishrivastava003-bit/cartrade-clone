import type { FilterState } from "../hooks/useFilters";
import { formatINR } from "../utils/format";

interface Props {
  filters: FilterState;
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  resetFilters: () => void;
  brands: string[];
  resultCount: number;
}

export default function FilterBar({
  filters,
  updateFilter,
  resetFilters,
  brands,
  resultCount,
}: Props) {
  return (
    <aside className="bg-panel text-ivory rounded-lg p-5 h-fit lg:sticky lg:top-6 flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-semibold text-sm tracking-wide uppercase text-amber">
          Control Panel
        </h2>
        <button
          onClick={resetFilters}
          className="text-xs text-steel hover:text-ivory transition-colors underline-offset-2 hover:underline"
        >
          Reset
        </button>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs text-steel">Search</label>
        <input
          value={filters.search}
          onChange={(e) => updateFilter("search", e.target.value)}
          placeholder="e.g. Swift, Creta..."
          className="bg-asphalt border border-white/10 rounded px-3 py-2 text-sm placeholder:text-white/30 focus:outline-none focus:border-amber"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs text-steel">Brand</label>
        <select
          value={filters.brand}
          onChange={(e) => updateFilter("brand", e.target.value)}
          className="bg-asphalt border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-amber"
        >
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-steel">Fuel</label>
          <select
            value={filters.fuel}
            onChange={(e) => updateFilter("fuel", e.target.value)}
            className="bg-asphalt border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-amber"
          >
            {["All", "Petrol", "Diesel", "CNG", "Electric"].map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-steel">Gearbox</label>
          <select
            value={filters.transmission}
            onChange={(e) => updateFilter("transmission", e.target.value)}
            className="bg-asphalt border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-amber"
          >
            {["All", "Manual", "Automatic"].map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between text-xs text-steel">
          <span>Max price</span>
          <span className="odometer text-amber">{formatINR(filters.maxPrice)}</span>
        </div>
        <input
          type="range"
          min={200000}
          max={2500000}
          step={50000}
          value={filters.maxPrice}
          onChange={(e) => updateFilter("maxPrice", Number(e.target.value))}
          className="accent-amber"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between text-xs text-steel">
          <span>Model year, from</span>
          <span className="odometer text-amber">{filters.minYear}</span>
        </div>
        <input
          type="range"
          min={2015}
          max={2025}
          step={1}
          value={filters.minYear}
          onChange={(e) => updateFilter("minYear", Number(e.target.value))}
          className="accent-amber"
        />
      </div>

      <div className="border-t border-white/10 pt-3 text-xs text-steel odometer">
        {resultCount} vehicles on the lot
      </div>
    </aside>
  );
}
