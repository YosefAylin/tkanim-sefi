import { describe, expect, it } from 'vitest';
import { matchesQuery, normalizeHebrew } from './normalize';

describe('normalizeHebrew', () => {
  it('removes niqqud and normalizes final letters', () => {
    expect(normalizeHebrew('תַּקָּן')).toBe('תקנ');
  });

  it('normalizes punctuation to spaces', () => {
    expect(normalizeHebrew('ת״י 1205, חלק 2')).toBe('תי 1205 חלק 2');
  });
});

describe('matchesQuery', () => {
  it('matches a partial word', () => {
    expect(matchesQuery('מפתחים במחיצות ללא פתחים', 'מפתח')).toBe(true);
  });

  it('matches singular and plural forms', () => {
    expect(matchesQuery('מחיצות ללא פתחים', 'מחיצה')).toBe(true);
    expect(matchesQuery('שיפועים מינימליים', 'שיפוע')).toBe(true);
    expect(matchesQuery('רשתות פלדה', 'רשת')).toBe(true);
  });

  it('matches final-letter variants', () => {
    expect(matchesQuery('בלוקי בטון', 'בטון')).toBe(true);
    expect(matchesQuery('ת״י 1205 חלק 2', '1205')).toBe(true);
  });

  it('matches interrupted letters (subsequence)', () => {
    expect(matchesQuery('מפתחים', 'מפימ')).toBe(true);
  });

  it('tolerates a single typo', () => {
    expect(matchesQuery('מחיצות', 'מחיצא')).toBe(true);
  });

  it('does not match unrelated words', () => {
    expect(matchesQuery('מפתחים', 'מחיצה')).toBe(false);
  });
});
