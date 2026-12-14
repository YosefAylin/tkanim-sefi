export type CoverArea = 'no-vehicles' | 'vehicles';
export type PipeMaterial = 'cast-iron-steel' | 'rigid-plastic';

export interface PipeCoverRow {
  area: CoverArea;
  material: PipeMaterial | 'any';
  minCoverCm: number;
}

export const pipeCoverRows: PipeCoverRow[] = [
  { area: 'no-vehicles', material: 'any', minCoverCm: 30 },
  { area: 'vehicles', material: 'cast-iron-steel', minCoverCm: 80 },
  { area: 'vehicles', material: 'rigid-plastic', minCoverCm: 100 },
];

export const coverAreaOptions: { value: string; label: string }[] = [
  { value: 'no-vehicles', label: 'ללא מעבר כלי רכב' },
  { value: 'vehicles', label: 'למעבר כלי רכב' },
];

export const pipeMaterialOptions: { value: string; label: string }[] = [
  { value: 'cast-iron-steel', label: 'יצקת ברזל / פלדה' },
  { value: 'rigid-plastic', label: 'פלסטיק קשיח' },
];
