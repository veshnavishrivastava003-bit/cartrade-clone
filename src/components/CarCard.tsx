import type { Car } from "../data/cars";
import { formatINR, formatKm } from "../utils/format";

interface Props {
  car: Car;
  onOpen: (id: number) => void;
  onCompareToggle: (id: number) => void;
  isSelected: boolean;
  compareDisabled: boolean;
}

export default function CarCard({
  car,
  onOpen,
  onCompareToggle,
  isSelected,
  compareDisabled,
}: Props) {
  return (
    <div className="bg-white rounded-lg overflow-hidden border border-black/5 hover:border-amber/60 transition-colors group flex flex-col">
      <button
        onClick={() => onOpen(car.id)}
        className="relative block text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber"
      >
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-40 object-cover"
          loading="lazy"
        />
        <span className="absolute top-2 left-2 bg-asphalt/85 text-ivory text-xs font-mono px-2 py-0.5 rounded">
          {car.year}
        </span>
      </button>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <div>
          <p className="font-display font-semibold text-asphalt leading-tight">
            {car.brand} {car.model}
          </p>
          <p className="text-xs text-steel">{car.city}</p>
        </div>

        <p className="odometer text-lg font-bold text-asphalt">{formatINR(car.price)}</p>

        <div className="flex flex-wrap gap-1.5 text-[11px] text-steel">
          <span className="odometer bg-ivory border border-black/10 rounded px-1.5 py-0.5">
            {formatKm(car.kmDriven)}
          </span>
          <span className="bg-ivory border border-black/10 rounded px-1.5 py-0.5">
            {car.fuel}
          </span>
          <span className="bg-ivory border border-black/10 rounded px-1.5 py-0.5">
            {car.transmission}
          </span>
          <span className="bg-ivory border border-black/10 rounded px-1.5 py-0.5">
            {car.owners === 1 ? "1st owner" : `${car.owners} owners`}
          </span>
        </div>

        <div className="mt-auto flex items-center gap-2 pt-2">
          <button
            onClick={() => onOpen(car.id)}
            className="flex-1 bg-asphalt text-ivory text-sm font-medium py-1.5 rounded hover:bg-steel transition-colors"
          >
            View details
          </button>
          <label
            className={`flex items-center gap-1.5 text-xs px-2 py-1.5 rounded border cursor-pointer select-none ${
              isSelected
                ? "bg-amber/15 border-amber text-asphalt"
                : "border-black/10 text-steel"
            } ${compareDisabled && !isSelected ? "opacity-40 cursor-not-allowed" : ""}`}
          >
            <input
              type="checkbox"
              checked={isSelected}
              disabled={compareDisabled && !isSelected}
              onChange={() => onCompareToggle(car.id)}
              className="accent-amber"
            />
            Compare
          </label>
        </div>
      </div>
    </div>
  );
}
