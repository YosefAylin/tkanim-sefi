export type DrainDiameter = 110 | 125 | 160 | 200;

export interface DrainSlopeRow {
  diameterMm: DrainDiameter;
  minSlopePct: number;
}

export const drainSlopeRows: DrainSlopeRow[] = [
  { diameterMm: 110, minSlopePct: 2.0 },
  { diameterMm: 125, minSlopePct: 1.5 },
  { diameterMm: 160, minSlopePct: 1.0 },
  { diameterMm: 200, minSlopePct: 0.8 },
];

export const MAX_SLOPE_PCT = 5;

export const drainDiameterOptions: { value: string; label: string }[] = drainSlopeRows.map(
  (row) => ({ value: String(row.diameterMm), label: `${row.diameterMm} מ״מ` }),
);

export function cleanoutSpacingM(diameterMm: number): number {
  return (diameterMm * 100) / 1000;
}
