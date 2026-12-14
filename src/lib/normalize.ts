const FINAL_LETTERS: Record<string, string> = {
  'ך': 'כ',
  'ם': 'מ',
  'ן': 'נ',
  'ף': 'פ',
  'ץ': 'צ',
};

const SUFFIXES = ['יות', 'ימ', 'ות', 'ית', 'ה', 'ת', 'נ'];

export function normalizeHebrew(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0591-\u05C7]/g, '')
    .replace(/[ךםןףץ]/g, (letter) => FINAL_LETTERS[letter] ?? letter)
    .replace(/[׳״'"]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .toLowerCase();
}

function stem(word: string): string {
  for (const suffix of SUFFIXES) {
    if (!word.endsWith(suffix)) continue;

    const result = word.slice(0, -suffix.length);
    if (result.length >= 3) return result;
  }

  return word;
}

function isSubsequence(needle: string, haystack: string): boolean {
  let index = 0;

  for (const letter of haystack) {
    if (letter === needle[index]) index += 1;
    if (index === needle.length) return true;
  }

  return needle.length === 0;
}

function editDistanceAtMostOne(first: string, second: string): boolean {
  if (Math.abs(first.length - second.length) > 1) return false;

  let firstIndex = 0;
  let secondIndex = 0;
  let edits = 0;

  while (firstIndex < first.length && secondIndex < second.length) {
    if (first[firstIndex] === second[secondIndex]) {
      firstIndex += 1;
      secondIndex += 1;
      continue;
    }

    edits += 1;
    if (edits > 1) return false;

    if (first.length > second.length) {
      firstIndex += 1;
    } else if (second.length > first.length) {
      secondIndex += 1;
    } else {
      firstIndex += 1;
      secondIndex += 1;
    }
  }

  if (firstIndex < first.length || secondIndex < second.length) edits += 1;

  return edits <= 1;
}

function looseWordMatch(word: string, token: string): boolean {
  const wordStem = stem(word);
  const tokenStem = stem(token);

  if (word.includes(token) || wordStem.includes(tokenStem)) return true;

  if (token.length >= 3 && isSubsequence(token, word)) return true;
  if (tokenStem.length >= 3 && isSubsequence(tokenStem, wordStem)) return true;

  if (token.length >= 4 && editDistanceAtMostOne(token, word)) return true;
  if (tokenStem.length >= 4 && editDistanceAtMostOne(tokenStem, wordStem)) {
    return true;
  }

  return false;
}

export function matchesQuery(haystack: string, query: string): boolean {
  const normalizedQuery = normalizeHebrew(query);
  if (!normalizedQuery) return true;

  const words = normalizeHebrew(haystack).split(' ').filter(Boolean);
  const tokens = normalizedQuery.split(' ').filter(Boolean);

  return tokens.every((token) => words.some((word) => looseWordMatch(word, token)));
}
