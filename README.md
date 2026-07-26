# CarTrade Clone — Vehicle Marketplace UI

A frontend project built for the CarTrade Tech Ltd. Front End Developer role.
Demonstrates React + TypeScript component architecture, state management,
data visualization, and responsive design — directly in the used-car
marketplace domain.

## Stack
- React 19 + TypeScript
- Vite
- Tailwind CSS
- Recharts (EMI amortization chart)

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

To build for production:
```bash
npm run build
npm run preview
```

## Features

- **Listing grid** — 80 mock car listings with image, price, year, km driven,
  fuel type, transmission, and ownership.
- **Filters** — live search, brand, fuel, transmission, price range slider,
  and minimum model year slider. All client-side, instant.
- **Compare** — select up to 3 cars and view a side-by-side spec table in a
  modal.
- **Detail page** — image gallery, spec cards, and a full EMI calculator:
  - Down payment / tenure / interest rate sliders
  - Live monthly EMI, loan amount, and total interest readout
  - A dashboard-style gauge for down payment percentage
  - Recharts area chart showing the loan balance amortizing over time
- **Dark / light toggle** in the header.
- **Fully responsive** — grid collapses from 3 columns → 2 → 1 on smaller
  screens; filter panel stacks above the listings on mobile.

## Design direction

Visual language is built around a dashboard / instrument-cluster metaphor
(fitting for an automotive product): a dark "control panel" for filters and
the EMI calculator, an amber accent standing in for dashboard indicator
lights, and monospace ("odometer") digits for all numeric data — price,
kilometers, EMI figures — mirroring how a car's trip computer displays
numbers.

## Project structure

```
src/
  components/    CarCard, FilterBar, CarDetail, CompareTable, EMICalculator
  hooks/         useFilters, useCompare
  data/          cars.ts (mock dataset, deterministic seeded generator)
  utils/         format.ts (INR currency / km formatting)
  App.tsx
```

## Notes for interview talking points

- All filtering/sorting is derived state via `useMemo` — no unnecessary
  re-renders.
- Compare selection is capped at 3 and disabled once full, with clear
  visual feedback on the checkbox.
- EMI math (reducing balance amortization) is computed from scratch, not
  a library — same approach used in the FinSight AI backtesting engine.
- Mock data uses a seeded PRNG so the dataset is stable across reloads
  (useful for demos/screenshots).
