import type { HeightBand } from './partitionSpan';

export type WallScheme = 'C' | 'D';
export type WallThickness = '15' | '20' | '22';

export interface ExteriorWallRow {
  scheme: WallScheme;
  thickness: WallThickness;
  band: HeightBand;
  spanM: number | null;
  status: 'ok' | 'unsuitable';
}

export const exteriorWallRows: ExteriorWallRow[] = [
  { scheme: 'C', thickness: '15', band: 'up-to-2.70', spanM: 2.6, status: 'ok' },
  { scheme: 'C', thickness: '15', band: '2.70-to-3.60', spanM: null, status: 'unsuitable' },
  { scheme: 'C', thickness: '20', band: 'up-to-2.70', spanM: 3.2, status: 'ok' },
  { scheme: 'C', thickness: '20', band: '2.70-to-3.60', spanM: 2.6, status: 'ok' },
  { scheme: 'C', thickness: '22', band: 'up-to-2.70', spanM: 3.5, status: 'ok' },
  { scheme: 'C', thickness: '22', band: '2.70-to-3.60', spanM: 2.8, status: 'ok' },
  { scheme: 'D', thickness: '15', band: 'up-to-2.70', spanM: 4.3, status: 'ok' },
  { scheme: 'D', thickness: '15', band: '2.70-to-3.60', spanM: 3.5, status: 'ok' },
  { scheme: 'D', thickness: '20', band: 'up-to-2.70', spanM: 5.7, status: 'ok' },
  { scheme: 'D', thickness: '20', band: '2.70-to-3.60', spanM: 4.1, status: 'ok' },
  { scheme: 'D', thickness: '22', band: 'up-to-2.70', spanM: 6.2, status: 'ok' },
  { scheme: 'D', thickness: '22', band: '2.70-to-3.60', spanM: 4.4, status: 'ok' },
];

export const wallThicknessOptions: { value: WallThickness; label: string }[] = [
  { value: '15', label: '15 ס״מ' },
  { value: '20', label: '20 ס״מ' },
  { value: '22', label: '22 ס״מ' },
];

export function wallSchemeLabel(scheme: WallScheme): string {
  return scheme === 'C'
    ? 'סכמה (ג) — פרק ב-4 צדדים'
    : 'סכמה (ד) — ריתום ב-3 צדדים ופרק בתחתית';
}

export function wallThicknessLabel(thickness: WallThickness): string {
  return `${thickness} ס״מ`;
}
