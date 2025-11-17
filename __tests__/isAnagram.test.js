/**
 * Test fixtures borrow classic anagram examples (e.g., Dormitory/Dirty room)
 * so behavior remains easy to recognize when suites fail.
 */
const { isAnagram } = require('../isAnagram');

describe('isAnagram basic behaviors', () => {
  const relaxedOptions = { ignoreCase: true, ignoreWhitespace: true };
  const runAnagram = (left, right, options) => isAnagram(left, right, options);

  describe('Baseline equality scenarios', () => {
    describe('Case sensitivity', () => {
      test('Returns true for classic anagram pair', () => {
        expect(runAnagram('listen', 'silent')).toBe(true);
      });

      test('Returns false when lengths differ', () => {
        expect(runAnagram('abc', 'ab')).toBe(false);
      });

      test('Enforces case sensitivity by default', () => {
        expect(runAnagram('Listen', 'silent')).toBe(false);
      });

      test('Supports ignoreCase for mixed casing inputs', () => {
        expect(runAnagram('Listen', 'silent', { ignoreCase: true })).toBe(true);
      });
    });

    describe('Whitespace handling', () => {
      test('Counts whitespace when ignoreWhitespace is omitted', () => {
        expect(runAnagram('a b', 'ab')).toBe(false);
      });

      test('Drops whitespace when ignoreWhitespace is enabled', () => {
        expect(runAnagram('a b', 'ab', { ignoreWhitespace: true })).toBe(true);
      });
    });

    describe('Punctuation handling', () => {
      test('Includes punctuation in comparisons by default', () => {
        expect(runAnagram('a,b!', 'b!a,')).toBe(true);
      });

      test('Returns false when punctuation differs', () => {
        expect(runAnagram('a,b!', 'a,b?')).toBe(false);
      });
    });
  });

  describe('Unicode normalization scenarios', () => {
    const decomposedLowercaseEAcute = 'e\u0301';
    const precomposedLowercaseEAcute = '\u00E9';
    const precomposedUppercaseEAcute = '\u00C9';

    test('Fails when composed and decomposed characters differ', () => {
      expect(runAnagram(precomposedLowercaseEAcute, decomposedLowercaseEAcute)).toBe(
        false
      );
      expect(
        runAnagram(precomposedLowercaseEAcute, decomposedLowercaseEAcute, {
          normalizeUnicode: true,
        })
      ).toBe(true);
    });

    describe('Normalization with option combinations', () => {
      test('Combines unicode normalization with case folding', () => {
        expect(
          runAnagram(precomposedUppercaseEAcute, decomposedLowercaseEAcute, {
            ignoreCase: true,
          })
        ).toBe(false);
        expect(
          runAnagram(precomposedUppercaseEAcute, decomposedLowercaseEAcute, {
            ignoreCase: true,
            normalizeUnicode: true,
          })
        ).toBe(true);
      });

      test('Keeps distinct ASCII strings unequal with normalization', () => {
        expect(
          runAnagram('abc', 'abd', { normalizeUnicode: true })
        ).toBe(false);
      });
    });
  });

  describe('Edge case inputs', () => {
    test('Treats empty strings as anagrams', () => {
      expect(runAnagram('', '')).toBe(true);
    });

    test('Treats empty and non-empty strings as different', () => {
      expect(runAnagram('', 'a')).toBe(false);
    });

    test('Coerces nullish values to empty strings', () => {
      expect(runAnagram(null, '')).toBe(true);
      expect(runAnagram(undefined, null)).toBe(true);
    });

    test('Requires duplicate character counts to match', () => {
      expect(runAnagram('aabbcc', 'abcabc')).toBe(true);
      expect(runAnagram('aabbcc', 'abccbaaa')).toBe(false);
    });

    test('Coerces non-string inputs prior to comparison', () => {
      expect(runAnagram(112233, 332211)).toBe(true);
      expect(runAnagram(112233, 33221)).toBe(false);
    });

    test('Supports combining ignoreCase and ignoreWhitespace', () => {
      expect(runAnagram('Dormitory', 'Dirty room', relaxedOptions)).toBe(true);
      expect(runAnagram('Dormitory', 'Dirty rooms', relaxedOptions)).toBe(false);
    });
  });
});
