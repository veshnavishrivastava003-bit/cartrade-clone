import { useState } from "react";

const MAX_COMPARE = 3;

export function useCompare() {
  const [selected, setSelected] = useState<number[]>([]);

  const toggle = (id: number) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, id];
    });
  };

  const clear = () => setSelected([]);
  const isSelected = (id: number) => selected.includes(id);
  const isFull = selected.length >= MAX_COMPARE;

  return { selected, toggle, clear, isSelected, isFull, maxCompare: MAX_COMPARE };
}
