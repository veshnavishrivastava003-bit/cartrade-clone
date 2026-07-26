import { useMemo, useState } from "react";
import type { Car } from "../data/cars";
import { CARS } from "../data/cars";

export interface FilterState {
  search: string;
  brand: string;
  fuel: string;
  transmission: string;
  maxPrice: number;
  minYear: number;
}

const initialState: FilterState = {
  search: "",
  brand: "All",
  fuel: "All",
  transmission: "All",
  maxPrice: 2500000,
  minYear: 2015,
};

export function useFilters() {
  const [filters, setFilters] = useState<FilterState>(initialState);

  const brands = useMemo(
    () => ["All", ...Array.from(new Set(CARS.map((c) => c.brand)))],
    []
  );

  const filtered: Car[] = useMemo(() => {
    return CARS.filter((c) => {
      if (
        filters.search &&
        !`${c.brand} ${c.model}`.toLowerCase().includes(filters.search.toLowerCase())
      )
        return false;
      if (filters.brand !== "All" && c.brand !== filters.brand) return false;
      if (filters.fuel !== "All" && c.fuel !== filters.fuel) return false;
      if (filters.transmission !== "All" && c.transmission !== filters.transmission)
        return false;
      if (c.price > filters.maxPrice) return false;
      if (c.year < filters.minYear) return false;
      return true;
    });
  }, [filters]);

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => setFilters(initialState);

  return { filters, updateFilter, resetFilters, filtered, brands };
}
