import { pipeCoverRows, type CoverArea, type PipeMaterial } from '../../content/data/pipeCover';
import type { CalcResult, CalcValues } from './types';

export function calcPipeCover(values: CalcValues): CalcResult {
  const area = String(values.area ?? '');
  const material = String(values.material ?? '');
  const expansiveClay = values.expansiveClay === true;

  if (area !== 'no-vehicles' && area !== 'vehicles') {
    return { status: 'invalid', headline: 'בחר סוג שטח מהרשימה.' };
  }

  const typedArea = area as CoverArea;
  let row = pipeCoverRows.find((item) => item.area === typedArea);

  if (typedArea === 'vehicles') {
    if (material !== 'cast-iron-steel' && material !== 'rigid-plastic') {
      return { status: 'invalid', headline: 'בחר חומר צינור מהרשימה.' };
    }
    const typedMaterial = material as PipeMaterial;
    row = pipeCoverRows.find(
      (item) => item.area === 'vehicles' && item.material === typedMaterial,
    );
  }

  if (!row) {
    return { status: 'invalid', headline: 'לא נמצא כיסוי מתאים לטבלה.' };
  }

  const details = [
    {
      label: 'סוג שטח',
      value: typedArea === 'no-vehicles' ? 'ללא מעבר כלי רכב' : 'למעבר כלי רכב',
    },
  ];

  if (typedArea === 'vehicles') {
    details.push({
      label: 'חומר צינור',
      value:
        material === 'cast-iron-steel' ? 'יצקת ברזל / פלדה' : 'פלסטיק קשיח',
    });
  }

  details.push({
    label: 'קרקע חרסית תופחת',
    value: expansiveClay ? 'כן' : 'לא',
  });

  const warnings: string[] = [];

  if (expansiveClay) {
    warnings.push(
      'קרקע חרסית תופחת: נדרש עיטוף בבטון מזוין B-20 בעובי 10 ס״מ לפחות, כיסוי חול 15 ס״מ, זיון φ10 וחישוקי φ6 כל 20 ס״מ.',
    );
  }

  return {
    status: warnings.length > 0 ? 'warning' : 'ok',
    headline: `כיסוי מינימלי: ${row.minCoverCm} ס״מ`,
    details,
    warnings,
    notes: [
      'אם לא ניתן להשיג את הכיסוי הנדרש: עיטוף בבטון מזוין B-20 בעובי 10 ס״מ לפחות מכל צד.',
    ],
  };
}
