import { drainDiameterOptions } from './data/drainSlope';
import { wallThicknessOptions } from './data/exteriorWall';
import { partitionThicknessOptions } from './data/partitionSpan';
import { coverAreaOptions, pipeMaterialOptions } from './data/pipeCover';
import type { CalcResult, CalcValues } from '../lib/calculators/types';
import { calcCleanoutSpacing } from '../lib/calculators/cleanoutSpacing';
import { calcDrainSlope } from '../lib/calculators/drainSlope';
import { calcExteriorWallSpan } from '../lib/calculators/exteriorWall';
import { calcPartitionSpan } from '../lib/calculators/partitionSpan';
import { calcPipeCover } from '../lib/calculators/pipeCover';
import { calcPlasterMesh } from '../lib/calculators/plasterMesh';

export interface CalculatorOption {
  value: string;
  label: string;
}

export interface CalculatorInput {
  id: string;
  label: string;
  type: 'select' | 'number' | 'checkbox';
  unit?: string;
  placeholder?: string;
  help?: string;
  min?: number;
  max?: number;
  step?: number;
  options?: CalculatorOption[] | ((values: CalcValues) => CalculatorOption[]);
  showIf?: (values: CalcValues) => boolean;
}

export interface CalculatorDef {
  id: string;
  title: string;
  shortTitle: string;
  standardId: string;
  description: string;
  citation: string;
  inputs: CalculatorInput[];
  defaults: CalcValues;
  compute: (values: CalcValues) => CalcResult;
  notes?: string[];
}

export const calculators: CalculatorDef[] = [
  {
    id: 'partition-span',
    title: 'מפתח מחיצה',
    shortTitle: 'מפתח מחיצה',
    standardId: 'concrete-partitions-table2',
    description: 'מפתח מקסימלי (L) במחיצת בלוקי בטון לפי סכמה, עובי וגובה.',
    citation: 'טבלה 2 — מפתחים במחיצות ללא פתחים',
    inputs: [
      {
        id: 'scheme',
        label: 'סכמה סטטית',
        type: 'select',
        options: [
          { value: '3', label: '3 סמכים — צלע עליונה חופשית' },
          { value: '4', label: '4 סמכים — פרק בכל הצדדים' },
        ],
      },
      {
        id: 'thickness',
        label: 'עובי המחיצה',
        type: 'select',
        options: (values) =>
          partitionThicknessOptions[values.scheme === '3' ? '3' : '4'],
      },
      {
        id: 'heightM',
        label: 'גובה המחיצה',
        type: 'number',
        unit: 'מ׳',
        min: 0.1,
        max: 10,
        step: 0.01,
        placeholder: 'לדוגמה 2.70',
      },
    ],
    defaults: { scheme: '4', thickness: '10', heightM: 2.7 },
    compute: calcPartitionSpan,
    notes: [
      'הסמכים נחשבו פרקיים לצורך החישוב.',
      'במחיצות גבוהות יש למקם חגורות כך שהמרווח האנכי לא יעלה על 2.70 מ׳.',
    ],
  },
  {
    id: 'exterior-wall-span',
    title: 'מפתח קיר חוץ',
    shortTitle: 'מפתח קיר חוץ',
    standardId: 'concrete-1523-table1',
    description: 'מפתח מקסימלי בקיר חוץ ללא פתחים לפי סכמה, עובי וגובה.',
    citation: 'ת״י 1523 טבלה 1',
    inputs: [
      {
        id: 'scheme',
        label: 'סכמה סטטית',
        type: 'select',
        options: [
          { value: 'C', label: 'סכמה (ג) — פרק ב-4 צדדים' },
          { value: 'D', label: 'סכמה (ד) — ריתום ב-3 צדדים ופרק בתחתית' },
        ],
      },
      {
        id: 'thickness',
        label: 'עובי הקיר',
        type: 'select',
        options: wallThicknessOptions,
      },
      {
        id: 'heightM',
        label: 'גובה הקיר',
        type: 'number',
        unit: 'מ׳',
        min: 0.1,
        max: 10,
        step: 0.01,
        placeholder: 'לדוגמה 2.70',
      },
    ],
    defaults: { scheme: 'C', thickness: '20', heightM: 2.7 },
    compute: calcExteriorWallSpan,
    notes: [
      'חישוב המפתח מבוסס על עומס רוח מקסימלי 100 ק״ג/מ״ר.',
      'בקירות גבוהים יותר (לרבות גמלון) יש למקם חגורות כך שהמרווח האנכי לא יעלה על 2.70 מ׳.',
    ],
  },
  {
    id: 'drain-slope',
    title: 'שיפוע נקז אופקי',
    shortTitle: 'שיפוע נקז',
    standardId: 'plumbing-1205-2-3',
    description: 'שיפוע מינימלי ומקסימלי לנקז אופקי, והפרש הגובה הנדרש לאורך צינור.',
    citation: 'ת״י 1205 חלק 2 סעיף 2.3.1',
    inputs: [
      {
        id: 'diameterMm',
        label: 'קוטר הצינור',
        type: 'select',
        options: drainDiameterOptions,
      },
      {
        id: 'lengthM',
        label: 'אורך הצינור',
        type: 'number',
        unit: 'מ׳',
        min: 0,
        step: 0.1,
        placeholder: 'אופציונלי',
      },
    ],
    defaults: { diameterMm: '110', lengthM: '' },
    compute: calcDrainSlope,
    notes: ['השיפוע המקסימלי 5% אלא אם נקבע אחרת בתוכנית.'],
  },
  {
    id: 'cleanout-spacing',
    title: 'מרווח פתחי ניקוי',
    shortTitle: 'פתחי ניקוי',
    standardId: 'plumbing-1205-2-3',
    description:
      'המרווח המקסימלי בין פתחי ניקוי לאורך נקז אופקי, לפי קוטר הצינור.',
    citation: 'ת״י 1205 חלק 2 סעיפים 2.3–2.4',
    inputs: [
      {
        id: 'diameterMm',
        label: 'קוטר הצינור',
        type: 'select',
        options: drainDiameterOptions,
      },
    ],
    defaults: { diameterMm: '110' },
    compute: calcCleanoutSpacing,
    notes: [
      'פתח ניקוי נדרש בתחילת הנקז, בכל שינוי כיוון, ובכל קטע שאורכו קוטר × 100.',
      'על קולטן אנכי: פתח תחתון בכל קומה שנייה או במרחק ≤7.0 מ׳.',
    ],
  },
  {
    id: 'pipe-cover',
    title: 'כיסוי צנרת ביוב',
    shortTitle: 'כיסוי צנרת',
    standardId: 'plumbing-1205-4-2-4-2',
    description: 'עומק כיסוי מינימלי לצנרת ביוב לפי סוג השטח וחומר הצינור.',
    citation: 'ת״י 1205 חלק 4 סעיף 2.4.2',
    inputs: [
      {
        id: 'area',
        label: 'סוג השטח',
        type: 'select',
        options: coverAreaOptions,
      },
      {
        id: 'material',
        label: 'חומר הצינור',
        type: 'select',
        options: pipeMaterialOptions,
        showIf: (values) => values.area === 'vehicles',
      },
      {
        id: 'expansiveClay',
        label: 'קרקע חרסית תופחת',
        type: 'checkbox',
        help: 'סמן אם ידוע שהקרקע חרסית תופחת.',
      },
    ],
    defaults: { area: 'no-vehicles', material: 'cast-iron-steel', expansiveClay: false },
    compute: calcPipeCover,
    notes: [
      'אם לא ניתן להשיג את הכיסוי: עיטוף בבטון מזוין B-20 בעובי 10 ס״מ לפחות מכל צד.',
    ],
  },
  {
    id: 'plaster-mesh',
    title: 'רשת פלדה בטיח',
    shortTitle: 'רשת פלדה',
    standardId: 'plaster-4-6-3',
    description: 'בדיקה מהירה אם נדרשת רשת פלדה בטיח, והוראות העיגון.',
    citation: 'סעיף 4.6.3',
    inputs: [
      {
        id: 'conditionA',
        label: 'חוזק המתיחה של הרקע נמוך מחוזק ההידבקות הנדרש',
        type: 'checkbox',
      },
      {
        id: 'conditionB',
        label: 'עובי שכבת הטיח המיישרת 30–50 מ״מ',
        type: 'checkbox',
      },
      {
        id: 'conditionC',
        label: 'טיח חוץ כהכנה לקרמיקה/פסיפס/אבן טבעית',
        type: 'checkbox',
      },
      {
        id: 'conditionD',
        label: 'מעל לוחות פוליסטירן ברוחב >250 מ״מ',
        type: 'checkbox',
      },
    ],
    defaults: {
      conditionA: false,
      conditionB: false,
      conditionC: false,
      conditionD: false,
    },
    compute: calcPlasterMesh,
    notes: ['הרשת נדרשת גם אם מתקיים תנאי אחד בלבד.'],
  },
];

export function getCalculator(id: string): CalculatorDef | undefined {
  return calculators.find((calculator) => calculator.id === id);
}

export function getCalculatorsForStandard(standardId: string): CalculatorDef[] {
  return calculators.filter((calculator) => calculator.standardId === standardId);
}
