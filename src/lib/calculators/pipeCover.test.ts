import { describe, expect, it } from 'vitest';
import { calcPipeCover } from './pipeCover';

describe('calcPipeCover', () => {
  it('returns 30 cm without vehicles', () => {
    const result = calcPipeCover({
      area: 'no-vehicles',
      material: 'cast-iron-steel',
      expansiveClay: false,
    });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('30');
  });

  it('returns 80 cm for cast iron under vehicles', () => {
    const result = calcPipeCover({
      area: 'vehicles',
      material: 'cast-iron-steel',
      expansiveClay: false,
    });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('80');
  });

  it('returns 100 cm for rigid plastic under vehicles', () => {
    const result = calcPipeCover({
      area: 'vehicles',
      material: 'rigid-plastic',
      expansiveClay: false,
    });

    expect(result.status).toBe('ok');
    expect(result.headline).toContain('100');
  });

  it('requires a material under vehicles', () => {
    const result = calcPipeCover({
      area: 'vehicles',
      material: '',
      expansiveClay: false,
    });

    expect(result.status).toBe('invalid');
  });

  it('adds expansive-clay requirements', () => {
    const result = calcPipeCover({
      area: 'no-vehicles',
      material: 'cast-iron-steel',
      expansiveClay: true,
    });

    expect(result.status).toBe('warning');
    expect(result.warnings?.[0]).toContain('חרסית');
  });
});
