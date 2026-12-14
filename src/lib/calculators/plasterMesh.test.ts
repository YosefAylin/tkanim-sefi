import { describe, expect, it } from 'vitest';
import { calcPlasterMesh } from './plasterMesh';

describe('calcPlasterMesh', () => {
  it('says no mesh is required when no condition is selected', () => {
    const result = calcPlasterMesh({
      conditionA: false,
      conditionB: false,
      conditionC: false,
      conditionD: false,
    });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('לא נדרשת');
  });

  it('requires mesh when condition A is selected', () => {
    const result = calcPlasterMesh({
      conditionA: true,
      conditionB: false,
      conditionC: false,
      conditionD: false,
    });

    expect(result.status).toBe('warning');
    expect(result.headline).toContain('נדרשת רשת פלדה');
  });

  it('lists every selected condition', () => {
    const result = calcPlasterMesh({
      conditionA: true,
      conditionB: true,
      conditionC: false,
      conditionD: false,
    });

    expect(result.warnings).toHaveLength(2);
  });

  it('requires mesh for exterior tiling', () => {
    const result = calcPlasterMesh({
      conditionA: false,
      conditionB: false,
      conditionC: true,
      conditionD: false,
    });

    expect(result.status).toBe('warning');
  });
});
