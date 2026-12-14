import { cleanoutSpacingM, drainSlopeRows } from '../../content/data/drainSlope';
import type { CalcResult, CalcValues } from './types';

function formatMeters(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

export function calcCleanoutSpacing(values: CalcValues): CalcResult {
  const diameterMm = Number(values.diameterMm);
  const row = drainSlopeRows.find((item) => item.diameterMm === diameterMm);

  if (!row) {
    return { status: 'invalid', headline: 'בחר קוטר צינור מהרשימה.' };
  }

  const spacingM = cleanoutSpacingM(row.diameterMm);

  return {
    status: 'ok',
    headline: `מרווח מקסימלי בין פתחי ניקוי: ${formatMeters(spacingM)} מ׳`,
    details: [
      { label: 'קוטר', value: `${row.diameterMm} מ״מ` },
      { label: 'מרווח מקסימלי', value: `${formatMeters(spacingM)} מ׳` },
    ],
    notes: [
      'פתח ניקוי נדרש בתחילת הנקז, בכל שינוי כיוון, ובכל קטע שאורכו קוטר × 100.',
      'על קולטן אנכי: פתח תחתון בכל קומה שנייה או במרחק ≤7.0 מ׳.',
    ],
  };
}
