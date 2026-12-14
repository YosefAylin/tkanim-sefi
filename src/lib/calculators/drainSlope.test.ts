import { describe, expect, it } from 'vitest';
import { calcDrainSlope } from './drainSlope';

describe('calcDrainSlope', () => {
  it('returns 2.0% minimum slope for 110 mm', () => {
    const result = calcDrainSlope({ diameterMm: '110', lengthM: '' });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('2.0%');
  });

  it('returns 0.8% minimum slope for 200 mm', () => {
    const result = calcDrainSlope({ diameterMm: '200', lengthM: '' });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('0.8%');
  });

  it('computes a 10–25 cm fall for 5 m at 110 mm', () => {
    const result = calcDrainSlope({ diameterMm: '110', lengthM: '5' });
    const fall = result.details?.find(
      (detail) => detail.label === 'הפרש גובה נדרש',
    );

    expect(fall?.value).toBe('10–25 ס״מ');
  });

  it('rejects a zero length', () => {
    const result = calcDrainSlope({ diameterMm: '110', lengthM: '0' });

    expect(result.status).toBe('invalid');
  });

  it('rejects an unknown diameter', () => {
    const result = calcDrainSlope({ diameterMm: '90', lengthM: '' });

    expect(result.status).toBe('invalid');
  });
});
