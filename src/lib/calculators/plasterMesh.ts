import type { CalcResult, CalcValues } from './types';

export const PLASTER_MESH_CONDITIONS = [
  {
    id: 'conditionA',
    label: 'חוזק המתיחה של הרקע נמוך מחוזק ההידבקות הנדרש',
  },
  {
    id: 'conditionB',
    label: 'עובי שכבת הטיח המיישרת 30–50 מ״מ',
  },
  {
    id: 'conditionC',
    label: 'טיח חוץ כהכנה לקרמיקה/פסיפס/אבן טבעית',
  },
  {
    id: 'conditionD',
    label: 'מעל לוחות פוליסטירן ברוחב >250 מ״מ',
  },
] as const;

const INSTALLATION_NOTES = [
  'עיגון בברגים עמידים לקורוזיה כל 300 מ״מ לכל היותר.',
  'כוח שליפה של לפחות 80 ק״ג לכל קיבוע.',
  'הרשת מרוחקת 10 מ״מ לפחות מהרקע ומכוסה בעובי טיח של 10 מ״מ לפחות.',
];

export function calcPlasterMesh(values: CalcValues): CalcResult {
  const details = PLASTER_MESH_CONDITIONS.map((condition) => ({
    label: condition.label,
    value: values[condition.id] === true ? 'כן' : 'לא',
  }));

  const selected = PLASTER_MESH_CONDITIONS.filter(
    (condition) => values[condition.id] === true,
  );

  if (selected.length > 0) {
    return {
      status: 'warning',
      headline: 'נדרשת רשת פלדה בטיח.',
      details,
      warnings: selected.map((condition) => `מתקיים: ${condition.label}.`),
      notes: INSTALLATION_NOTES,
    };
  }

  return {
    status: 'ok',
    headline: 'לא נדרשת רשת פלדה לפי התנאים שנבחרו.',
    details,
    notes: [
      'אם עובי הטיח המיישר עולה על 50 מ״מ — יש לפעול לפי הנחיות המתכנן.',
      'ייתכן שנדרשות דרישות נוספות לפי התוכנית או המתכנן.',
    ],
  };
}
