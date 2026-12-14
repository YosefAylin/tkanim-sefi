export type SupportScheme = '3' | '4';
export type HeightBand = 'up-to-2.70' | '2.70-to-3.60';
export type PartitionThickness = '7' | '10' | '15+' | '15' | '20';

export type PartitionSpanStatus = 'ok' | 'not-recommended' | 'no-value';

export interface PartitionSpanRow {
  scheme: SupportScheme;
  thickness: PartitionThickness;
  band: HeightBand;
  spanM: number | null;
  status: PartitionSpanStatus;
}

export const partitionSpanRows: PartitionSpanRow[] = [
  { scheme: '3', thickness: '7', band: 'up-to-2.70', spanM: 2.0, status: 'ok' },
  { scheme: '3', thickness: '7', band: '2.70-to-3.60', spanM: null, status: 'not-recommended' },
  { scheme: '3', thickness: '10', band: 'up-to-2.70', spanM: 3.2, status: 'ok' },
  { scheme: '3', thickness: '10', band: '2.70-to-3.60', spanM: null, status: 'no-value' },
  { scheme: '3', thickness: '15+', band: 'up-to-2.70', spanM: 4.9, status: 'ok' },
  { scheme: '3', thickness: '15+', band: '2.70-to-3.60', spanM: null, status: 'no-value' },
  { scheme: '4', thickness: '7', band: 'up-to-2.70', spanM: 2.5, status: 'ok' },
  { scheme: '4', thickness: '7', band: '2.70-to-3.60', spanM: 2.4, status: 'ok' },
  { scheme: '4', thickness: '10', band: 'up-to-2.70', spanM: 5.8, status: 'ok' },
  { scheme: '4', thickness: '10', band: '2.70-to-3.60', spanM: 4.0, status: 'ok' },
  { scheme: '4', thickness: '15', band: 'up-to-2.70', spanM: 8.0, status: 'ok' },
  { scheme: '4', thickness: '15', band: '2.70-to-3.60', spanM: 6.5, status: 'ok' },
  { scheme: '4', thickness: '20', band: 'up-to-2.70', spanM: 8.0, status: 'ok' },
  { scheme: '4', thickness: '20', band: '2.70-to-3.60', spanM: 8.0, status: 'ok' },
];

export const partitionThicknessOptions: Record<
  SupportScheme,
  { value: PartitionThickness; label: string }[]
> = {
  '3': [
    { value: '7', label: '7 ס״מ' },
    { value: '10', label: '10 ס״מ' },
    { value: '15+', label: '15 ס״מ ומעלה' },
  ],
  '4': [
    { value: '7', label: '7 ס״מ' },
    { value: '10', label: '10 ס״מ' },
    { value: '15', label: '15 ס״מ' },
    { value: '20', label: '20 ס״מ' },
  ],
};

export function schemeLabel(scheme: SupportScheme): string {
  return scheme === '3'
    ? '3 סמכים — צלע עליונה חופשית'
    : '4 סמכים — פרק בכל הצדדים';
}

export function thicknessLabel(thickness: PartitionThickness): string {
  return thickness === '15+' ? '15 ס״מ ומעלה' : `${thickness} ס״מ`;
}

export function bandLabel(band: HeightBand): string {
  return band === 'up-to-2.70' ? 'עד 2.70 מ׳' : '2.70–3.60 מ׳';
}
