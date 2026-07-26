import { useState } from "react";
import { CARS } from "./data/cars";
import { useFilters } from "./hooks/useFilters";
import { useCompare } from "./hooks/useCompare";
import FilterBar from "./components/FilterBar";
import CarCard from "./components/CarCard";
import CarDetail from "./components/CarDetail";
import CompareTable from "./components/CompareTable";

export default function App() {
  const { filters, updateFilter, resetFilters, filtered, brands } = useFilters();
  const { selected, toggle, clear, isSelected, isFull } = useCompare();
  const [openId, setOpenId] = useState<number | null>(null);
  const [showCompare, setShowCompare] = useState(false);
  const [dark, setDark] = useState(false);

  const openCar = openId != null ? CARS.find((c) => c.id === openId) ?? null : null;
  const compareCars = CARS.filter((c) => selected.includes(c.id));

  return (
    <div>
      <div
        className={`min-h-screen transition-colors ${
          dark ? "bg-asphalt text-ivory" : "bg-ivory text-asphalt"
        }`}
      >
        <header className="bg-asphalt text-ivory sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-amber" />
              <h1 className="font-display font-bold text-lg tracking-tight">
                Car<span className="text-amber">Trade</span> Clone
              </h1>
            </div>
            <div className="flex items-center gap-4">
              {selected.length > 0 && (
                <button
                  onClick={() => setShowCompare(true)}
                  className="text-sm bg-amber text-asphalt font-medium px-3 py-1.5 rounded hover:brightness-110 transition"
                >
                  Compare ({selected.length})
                </button>
              )}
              <button
                onClick={() => setDark((d) => !d)}
                aria-label="Toggle theme"
                className="text-steel hover:text-ivory transition-colors text-sm"
              >
                {dark ? "☀︎ Light" : "☾ Dark"}
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {openCar ? (
            <CarDetail car={openCar} onBack={() => setOpenId(null)} />
          ) : (
            <div className="grid lg:grid-cols-[280px_1fr] gap-6">
              <FilterBar
                filters={filters}
                updateFilter={updateFilter}
                resetFilters={resetFilters}
                brands={brands}
                resultCount={filtered.length}
              />

              <div>
                {filtered.length === 0 ? (
                  <div className="text-center py-20 text-steel">
                    <p className="font-display text-lg text-asphalt mb-1">No vehicles match those filters</p>
                    <p className="text-sm">Try widening the price range or clearing a filter.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {filtered.map((car) => (
                      <CarCard
                        key={car.id}
                        car={car}
                        onOpen={setOpenId}
                        onCompareToggle={toggle}
                        isSelected={isSelected(car.id)}
                        compareDisabled={isFull}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {showCompare && (
        <CompareTable
          cars={compareCars}
          onRemove={toggle}
          onClose={() => {
            setShowCompare(false);
            if (compareCars.length === 0) clear();
          }}
        />
      )}
    </div>
  );
}
