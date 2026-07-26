import type { Car } from "../data/cars";
import { formatINR, formatKm } from "../utils/format";

interface Props {
  cars: Car[];
  onRemove: (id: number) => void;
  onClose: () => void;
}

const ROWS: { label: string; get: (c: Car) => string }[] = [
  { label: "Price", get: (c) => formatINR(c.price) },
  { label: "Model year", get: (c) => String(c.year) },
  { label: "Kilometers", get: (c) => formatKm(c.kmDriven) },
  { label: "Fuel", get: (c) => c.fuel },
  { label: "Transmission", get: (c) => c.transmission },
  { label: "Ownership", get: (c) => (c.owners === 1 ? "1st owner" : `${c.owners} owners`) },
  { label: "City", get: (c) => c.city },
];

export default function CompareTable({ cars, onRemove, onClose }: Props) {
  if (cars.length === 0) return null;

  return (
    <div className="fixed inset-0 bg-asphalt/70 flex items-end sm:items-center justify-center z-50 p-4">
      <div className="bg-ivory rounded-lg max-w-3xl w-full max-h-[85vh] overflow-auto shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b border-black/10 sticky top-0 bg-ivory">
          <h2 className="font-display font-semibold text-lg text-asphalt">
            Side-by-side comparison
          </h2>
          <button
            onClick={onClose}
            className="text-steel hover:text-asphalt text-sm px-2 py-1"
            aria-label="Close comparison"
          >
            ✕
          </button>
        </div>

        <div className="p-4 overflow-x-auto">
          <table className="w-full text-sm min-w-[500px]">
            <thead>
              <tr>
                <th className="text-left text-xs text-steel font-normal pb-2 w-28"></th>
                {cars.map((c) => (
                  <th key={c.id} className="text-left pb-2 px-2">
                    <div className="flex flex-col gap-1">
                      <img
                        src={c.image}
                        alt=""
                        className="w-full h-20 object-cover rounded"
                      />
                      <span className="font-display font-semibold text-asphalt text-xs leading-tight">
                        {c.brand} {c.model}
                      </span>
                      <button
                        onClick={() => onRemove(c.id)}
                        className="text-[11px] text-alertred self-start"
                      >
                        Remove
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label} className="border-t border-black/10">
                  <td className="text-xs text-steel py-2 pr-2">{row.label}</td>
                  {cars.map((c) => (
                    <td key={c.id} className="odometer text-asphalt py-2 px-2">
                      {row.get(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
