const { isAnagram } = require('../isAnagram');

describe('isAnagram basic behaviors', () => {
  test('simple anagram true', () => {
    expect(isAnagram('listen', 'silent')).toBe(true);
  });

  test('different lengths false', () => {
    expect(isAnagram('abc', 'ab')).toBe(false);
  });

  test('case sensitive default', () => {
    expect(isAnagram('Listen', 'silent')).toBe(false);
  });

  test('ignoreCase option works', () => {
    expect(isAnagram('Listen', 'silent', { ignoreCase: true })).toBe(true);
  });

  test('whitespace counts by default', () => {
    expect(isAnagram('a b', 'ab')).toBe(false);
  });

  test('ignoreWhitespace option works', () => {
    expect(isAnagram('a b', 'ab', { ignoreWhitespace: true })).toBe(true);
  });

  test('punctuation counts by default', () => {
    expect(isAnagram('a,b!', 'b!a,')).toBe(true);
  });

  test('unicode normalization - combined vs decomposed', () => {
    const a = '\u00E9'; // é
    const b = 'e\u0301'; // e + acute
    expect(isAnagram(a, b)).toBe(false);
    expect(isAnagram(a, b, { normalizeUnicode: true })).toBe(true);
  });

  test('empty strings are anagrams', () => {
    expect(isAnagram('', '')).toBe(true);
  });

  test('null/undefined treated as empty string', () => {
    expect(isAnagram(null, '')).toBe(true);
    expect(isAnagram(undefined, null)).toBe(true);
  });
});
