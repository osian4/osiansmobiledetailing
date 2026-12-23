// Starting prices in pence (integer maths avoids rounding errors).
export const SERVICE_PRICES: Record<string, number> = {
  "Interior Detail": 12000,
  "Signature Detail": 18000,
  "Exterior Detail": 8000,
};
export const ADD_ON_PRICES: Record<string, number> = {
  "Paint Decontamination": 5000,
  "Deep Interior Extraction": 4000,
  "Engine Bay Refresh": 3000,
};
export const VEHICLE_SIZE_SURCHARGES: Record<string, number> = {
  "Hatchback / Coupe": 0,
  "Saloon / Estate": 1000,
  "SUV / 4x4 / Van": 3000,
};

// Whole pounds show as "£120"; anything with pence keeps two decimals.
export const formatPounds = (pence: number) =>
  pence % 100 === 0 ? `£${pence / 100}` : `£${(pence / 100).toFixed(2)}`;

export function estimate(service: string, addOns: string[], vehicleSize = "") {
  const lines: { name: string; pence: number }[] = [];
  if (SERVICE_PRICES[service] !== undefined) lines.push({ name: service, pence: SERVICE_PRICES[service] });
  for (const a of addOns) if (ADD_ON_PRICES[a] !== undefined) lines.push({ name: a, pence: ADD_ON_PRICES[a] });
  const vehicleSurcharge = VEHICLE_SIZE_SURCHARGES[vehicleSize] ?? 0;
  if (vehicleSurcharge > 0) lines.push({ name: `${vehicleSize} vehicle supplement`, pence: vehicleSurcharge });
  return { lines, total: lines.reduce((s, l) => s + l.pence, 0) };
}
