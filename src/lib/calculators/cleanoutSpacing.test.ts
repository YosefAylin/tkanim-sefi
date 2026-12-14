import { describe, expect, it } from 'vitest';
import { calcCleanoutSpacing } from './cleanoutSpacing';

describe('calcCleanoutSpacing', () => {
  it('returns 11 m for a 110 mm pipe', () => {
    const result = calcCleanoutSpacing({ diameterMm: '110' });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('11');
  });

  it('returns 12.5 m for a 125 mm pipe', () => {
    const result = calcCleanoutSpacing({ diameterMm: '125' });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('12.5');
  });

  it('returns 16 m for a 160 mm pipe', () => {
    const result = calcCleanoutSpacing({ diameterMm: '160' });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('16');
  });

  it('returns 20 m for a 200 mm pipe', () => {
    const result = calcCleanoutSpacing({ diameterMm: '200' });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('20');
  });

  it('rejects an unknown diameter', () => {
    const result = calcCleanoutSpacing({ diameterMm: '90' });

    expect(result.status).toBe('invalid');
  });
});
