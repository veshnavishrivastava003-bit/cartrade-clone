import type { Car } from "../data/cars";
import { formatINR, formatKm } from "../utils/format";
import EMICalculator from "./EMICalculator";

interface Props {
  car: Car;
  onBack: () => void;
}

export default function CarDetail({ car, onBack }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <button
        onClick={onBack}
        className="text-sm text-steel hover:text-asphalt self-start flex items-center gap-1"
      >
        ← Back to listings
      </button>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="flex flex-col gap-3">
          <img
            src={car.image}
            alt={`${car.brand} ${car.model}`}
            className="w-full h-72 object-cover rounded-lg"
          />
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((n) => (
              <img
                key={n}
                src={`${car.image}&blur=${n}`}
                alt=""
                className="w-full h-20 object-cover rounded"
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <p className="text-xs text-steel odometer">{car.year} · {car.city}</p>
            <h1 className="font-display text-2xl font-bold text-asphalt">
              {car.brand} {car.model}
            </h1>
            <p className="odometer text-3xl font-bold text-amber mt-1">{formatINR(car.price)}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              ["Kilometers driven", formatKm(car.kmDriven)],
              ["Fuel type", car.fuel],
              ["Transmission", car.transmission],
              ["Ownership", car.owners === 1 ? "1st owner" : `${car.owners} owners`],
            ].map(([label, value]) => (
              <div key={label} className="bg-white border border-black/5 rounded-lg p-3">
                <p className="text-xs text-steel">{label}</p>
                <p className="odometer font-semibold text-asphalt">{value}</p>
              </div>
            ))}
          </div>

          <button className="bg-asphalt text-ivory font-medium py-2.5 rounded hover:bg-steel transition-colors">
            Contact seller
          </button>
        </div>
      </div>

      <EMICalculator price={car.price} />
    </div>
  );
}
