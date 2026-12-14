import {
  bandLabel,
  partitionSpanRows,
  partitionThicknessOptions,
  schemeLabel,
  thicknessLabel,
  type HeightBand,
  type PartitionThickness,
  type SupportScheme,
} from '../../content/data/partitionSpan';
import type { CalcResult, CalcValues } from './types';

const EPSILON = 0.001;

export function calcPartitionSpan(values: CalcValues): CalcResult {
  const scheme = String(values.scheme ?? '');
  const thickness = String(values.thickness ?? '');
  const heightM = Number(values.heightM);

  if (scheme !== '3' && scheme !== '4') {
    return { status: 'invalid', headline: 'בחר סכמה סטטית.' };
  }

  const allowedThicknesses = partitionThicknessOptions[scheme].map((option) => option.value);
  if (!allowedThicknesses.includes(thickness as PartitionThickness)) {
    return { status: 'invalid', headline: 'בחר עובי מחיצה מהרשימה.' };
  }

  if (!Number.isFinite(heightM) || heightM <= 0) {
    return { status: 'invalid', headline: 'הזן גובה חוקי במטרים.' };
  }

  if (heightM > 3.6 + EPSILON) {
    return {
      status: 'out-of-scope',
      headline: 'הגובה מחוץ לטבלה (מעל 3.60 מ׳).',
      warnings: ['יש להיוועץ במהנדס לחישוב המפתח.'],
    };
  }

  const band: HeightBand = heightM <= 2.7 + EPSILON ? 'up-to-2.70' : '2.70-to-3.60';
  const typedScheme = scheme as SupportScheme;
  const typedThickness = thickness as PartitionThickness;
  const row = partitionSpanRows.find(
    (item) =>
      item.scheme === typedScheme &&
      item.thickness === typedThickness &&
      item.band === band,
  );

  if (!row) {
    return { status: 'invalid', headline: 'השילוב שנבחר אינו קיים בטבלה.' };
  }

  const details = [
    { label: 'סכמה', value: schemeLabel(typedScheme) },
    { label: 'עובי', value: thicknessLabel(typedThickness) },
    { label: 'טווח גובה', value: bandLabel(band) },
  ];

  const notes = [
    'במחיצות גבוהות יש למקם חגורות כך שהמרווח האנכי לא יעלה על 2.70 מ׳.',
  ];

  if (row.status === 'ok' && row.spanM !== null) {
    return {
      status: 'ok',
      headline: `מפתח מקסימלי: ${row.spanM.toFixed(2)} מ׳`,
      details,
      notes,
    };
  }

  if (row.status === 'not-recommended') {
    return {
      status: 'warning',
      headline: 'לא מומלץ לבנות מחיצה ללא סמך עליון בגובה זה.',
      details,
      warnings: ['הטבלה אינה נותנת מפתח מקסימלי לטווח גובה זה.'],
      notes: ['יש להיוועץ במהנדס או להוסיף סמך עליון.'],
    };
  }

  return {
    status: 'warning',
    headline: 'אין ערך בטבלה לטווח גובה זה.',
    details,
    warnings: ['נדרש סמך עליון או חישוב מהנדס.'],
    notes,
  };
}
