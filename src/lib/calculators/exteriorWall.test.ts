import { describe, expect, it } from 'vitest';
import { calcExteriorWallSpan } from './exteriorWall';

describe('calcExteriorWallSpan', () => {
  it('returns 2.60 m for scheme C, 15 cm, 2.70 m', () => {
    const result = calcExteriorWallSpan({
      scheme: 'C',
      thickness: '15',
      heightM: 2.7,
    });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('2.60');
  });

  it('warns that 15 cm is unsuitable for scheme C at 3.60 m', () => {
    const result = calcExteriorWallSpan({
      scheme: 'C',
      thickness: '15',
      heightM: 3.6,
    });

    expect(result.status).toBe('warning');
    expect(result.headline).toContain('אינו מתאים');
  });

  it('returns 2.60 m for scheme C, 20 cm, 3.60 m', () => {
    const result = calcExteriorWallSpan({
      scheme: 'C',
      thickness: '20',
      heightM: 3.6,
    });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('2.60');
  });

  it('returns 4.30 m for scheme D, 15 cm, 2.70 m', () => {
    const result = calcExteriorWallSpan({
      scheme: 'D',
      thickness: '15',
      heightM: 2.7,
    });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('4.30');
  });

  it('returns 4.40 m for scheme D, 22 cm, 3.60 m', () => {
    const result = calcExteriorWallSpan({
      scheme: 'D',
      thickness: '22',
      heightM: 3.6,
    });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('4.40');
  });

  it('returns out-of-scope above 3.60 m', () => {
    const result = calcExteriorWallSpan({
      scheme: 'D',
      thickness: '22',
      heightM: 3.61,
    });

    expect(result.status).toBe('out-of-scope');
  });

  it('rejects an invalid scheme', () => {
    const result = calcExteriorWallSpan({
      scheme: 'A',
      thickness: '20',
      heightM: 2.7,
    });

    expect(result.status).toBe('invalid');
  });

  it('rejects an invalid thickness', () => {
    const result = calcExteriorWallSpan({
      scheme: 'C',
      thickness: '10',
      heightM: 2.7,
    });

    expect(result.status).toBe('invalid');
  });
});
