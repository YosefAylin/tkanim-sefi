export type CalcValues = Record<string, string | number | boolean>;

export type CalcStatus = 'ok' | 'warning' | 'invalid' | 'out-of-scope';

export interface CalcDetail {
  label: string;
  value: string;
}

export interface CalcResult {
  status: CalcStatus;
  headline: string;
  details?: CalcDetail[];
  warnings?: string[];
  notes?: string[];
}
