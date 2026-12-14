import { describe, expect, it } from 'vitest';
import { calcPartitionSpan } from './partitionSpan';

describe('calcPartitionSpan', () => {
  it('returns 2.00 m for 3 supports, 7 cm, up to 2.70 m', () => {
    const result = calcPartitionSpan({
      scheme: '3',
      thickness: '7',
      heightM: 2.7,
    });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('2.00');
  });

  it('warns for 3 supports, 7 cm, above 2.70 m', () => {
    const result = calcPartitionSpan({
      scheme: '3',
      thickness: '7',
      heightM: 3.0,
    });

    expect(result.status).toBe('warning');
    expect(result.headline).toContain('לא מומלץ');
  });

  it('warns for 3 supports, 10 cm, above 2.70 m (no table value)', () => {
    const result = calcPartitionSpan({
      scheme: '3',
      thickness: '10',
      heightM: 3.0,
    });

    expect(result.status).toBe('warning');
    expect(result.headline).toContain('אין ערך');
  });

  it('returns 4.00 m for 4 supports, 10 cm, 3.60 m', () => {
    const result = calcPartitionSpan({
      scheme: '4',
      thickness: '10',
      heightM: 3.6,
    });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('4.00');
  });

  it('returns 8.00 m for 4 supports, 20 cm, 3.60 m', () => {
    const result = calcPartitionSpan({
      scheme: '4',
      thickness: '20',
      heightM: 3.6,
    });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('8.00');
  });

  it('returns out-of-scope above 3.60 m', () => {
    const result = calcPartitionSpan({
      scheme: '4',
      thickness: '20',
      heightM: 3.61,
    });

    expect(result.status).toBe('out-of-scope');
  });

  it('rejects a thickness that is not valid for the scheme', () => {
    const result = calcPartitionSpan({
      scheme: '3',
      thickness: '20',
      heightM: 2.5,
    });

    expect(result.status).toBe('invalid');
  });

  it('rejects a non-positive height', () => {
    const result = calcPartitionSpan({
      scheme: '4',
      thickness: '10',
      heightM: 0,
    });

    expect(result.status).toBe('invalid');
  });
});
