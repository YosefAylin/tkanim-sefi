import { drainSlopeRows, MAX_SLOPE_PCT } from '../../content/data/drainSlope';
import type { CalcResult, CalcValues } from './types';

function formatCm(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

export function calcDrainSlope(values: CalcValues): CalcResult {
  const diameterMm = Number(values.diameterMm);
  const rawLength = values.lengthM;
  const row = drainSlopeRows.find((item) => item.diameterMm === diameterMm);

  if (!row) {
    return { status: 'invalid', headline: 'בחר קוטר צינור מהרשימה.' };
  }

  const details = [
    { label: 'קוטר', value: `${row.diameterMm} מ״מ` },
    { label: 'שיפוע מינימלי', value: `${row.minSlopePct.toFixed(1)}%` },
    { label: 'שיפוע מקסימלי', value: `${MAX_SLOPE_PCT.toFixed(1)}%` },
  ];

  const notes = ['השיפוע המקסימלי 5% אלא אם נקבע אחרת בתוכנית.'];

  if (rawLength === undefined || rawLength === null || rawLength === '') {
    return {
      status: 'ok',
      headline: `שיפוע מינימלי: ${row.minSlopePct.toFixed(1)}%`,
      details,
      notes,
    };
  }

  const lengthM = Number(rawLength);
  if (!Number.isFinite(lengthM) || lengthM <= 0) {
    return {
      status: 'invalid',
      headline: 'הזן אורך צינור חוקי במטרים, או השאר ריק.',
    };
  }

  const minFallCm = lengthM * row.minSlopePct;
  const maxFallCm = lengthM * MAX_SLOPE_PCT;

  return {
    status: 'ok',
    headline: `שיפוע מינימלי: ${row.minSlopePct.toFixed(1)}%`,
    details: [
      ...details,
      { label: 'אורך', value: `${lengthM.toFixed(2)} מ׳` },
      {
        label: 'הפרש גובה נדרש',
        value: `${formatCm(minFallCm)}–${formatCm(maxFallCm)} ס״מ`,
      },
    ],
    notes,
  };
}
