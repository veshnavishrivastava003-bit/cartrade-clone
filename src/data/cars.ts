export interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number; // in INR
  kmDriven: number;
  fuel: "Petrol" | "Diesel" | "CNG" | "Electric";
  transmission: "Manual" | "Automatic";
  owners: number;
  city: string;
  image: string;
}

const brands = [
  { brand: "Maruti Suzuki", models: ["Swift", "Baleno", "Dzire", "Brezza", "Ertiga"] },
  { brand: "Hyundai", models: ["i20", "Creta", "Venue", "Verna", "Grand i10"] },
  { brand: "Tata", models: ["Nexon", "Punch", "Harrier", "Altroz", "Tiago"] },
  { brand: "Mahindra", models: ["XUV700", "Scorpio-N", "Thar", "XUV300"] },
  { brand: "Honda", models: ["City", "Amaze", "Jazz"] },
  { brand: "Toyota", models: ["Innova Crysta", "Fortuner", "Glanza"] },
  { brand: "Kia", models: ["Seltos", "Sonet", "Carens"] },
];

const cities = ["Bhopal", "Indore", "Hyderabad", "Pune", "Delhi", "Bengaluru", "Ahmedabad"];
const fuels: Car["fuel"][] = ["Petrol", "Diesel", "CNG", "Electric"];
const transmissions: Car["transmission"][] = ["Manual", "Automatic"];

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function generateCars(count: number): Car[] {
  const rand = seededRandom(42);
  const cars: Car[] = [];
  for (let i = 0; i < count; i++) {
    const b = brands[Math.floor(rand() * brands.length)];
    const model = b.models[Math.floor(rand() * b.models.length)];
    const year = 2015 + Math.floor(rand() * 11);
    const basePrice = 400000 + Math.floor(rand() * 1600000);
    const ageFactor = 1 - (2026 - year) * 0.045;
    const price = Math.round((basePrice * Math.max(ageFactor, 0.35)) / 1000) * 1000;
    const kmDriven = Math.floor(5000 + rand() * 95000);
    const fuel = fuels[Math.floor(rand() * fuels.length)];
    const transmission = transmissions[Math.floor(rand() * transmissions.length)];
    const owners = 1 + Math.floor(rand() * 3);
    const city = cities[Math.floor(rand() * cities.length)];
    cars.push({
      id: i + 1,
      brand: b.brand,
      model,
      year,
      price,
      kmDriven,
      fuel,
      transmission,
      owners,
      city,
      image: `https://picsum.photos/seed/car${i + 1}/400/260`,
    });
  }
  return cars;
}

export const CARS: Car[] = generateCars(80);
