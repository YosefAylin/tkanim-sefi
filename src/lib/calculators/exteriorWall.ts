import {
  bandLabel,
  type HeightBand,
} from '../../content/data/partitionSpan';
import {
  exteriorWallRows,
  wallSchemeLabel,
  wallThicknessLabel,
  wallThicknessOptions,
  type WallScheme,
  type WallThickness,
} from '../../content/data/exteriorWall';
import type { CalcResult, CalcValues } from './types';

const EPSILON = 0.001;

export function calcExteriorWallSpan(values: CalcValues): CalcResult {
  const scheme = String(values.scheme ?? '');
  const thickness = String(values.thickness ?? '');
  const heightM = Number(values.heightM);

  if (scheme !== 'C' && scheme !== 'D') {
    return { status: 'invalid', headline: 'בחר סכמה סטטית.' };
  }

  if (!wallThicknessOptions.some((option) => option.value === thickness)) {
    return { status: 'invalid', headline: 'בחר עובי קיר מהרשימה.' };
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
  const typedScheme = scheme as WallScheme;
  const typedThickness = thickness as WallThickness;
  const row = exteriorWallRows.find(
    (item) =>
      item.scheme === typedScheme &&
      item.thickness === typedThickness &&
      item.band === band,
  );

  if (!row) {
    return { status: 'invalid', headline: 'השילוב שנבחר אינו קיים בטבלה.' };
  }

  const details = [
    { label: 'סכמה', value: wallSchemeLabel(typedScheme) },
    { label: 'עובי', value: wallThicknessLabel(typedThickness) },
    { label: 'טווח גובה', value: bandLabel(band) },
  ];

  const notes = [
    'חישוב המפתח מבוסס על עומס רוח מקסימלי 100 ק״ג/מ״ר.',
    'בקירות גבוהים יותר (לרבות גמלון) יש למקם חגורות כך שהמרווח האנכי לא יעלה על 2.70 מ׳.',
  ];

  if (row.status === 'ok' && row.spanM !== null) {
    return {
      status: 'ok',
      headline: `מפתח מקסימלי: ${row.spanM.toFixed(2)} מ׳`,
      details,
      notes,
    };
  }

  return {
    status: 'warning',
    headline: 'עובי זה אינו מתאים לגובה ולסכמה שנבחרו.',
    details,
    warnings: ['יש לבחור עובי אחר או להיוועץ במהנדס.'],
    notes,
  };
}
