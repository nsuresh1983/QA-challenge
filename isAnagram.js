const WHITESPACE_PATTERN = /\s+/g;

const DEFAULT_OPTIONS = Object.freeze({
  ignoreCase: false,
  ignoreWhitespace: false,
  normalizeUnicode: false,
});

/**
 * Return a safe string representation for downstream transforms.
 * @param {*} candidate
 * @returns {string}
 */
function coerceToString(candidate) {
  if (candidate === null || candidate === undefined) return '';
  
  return String(candidate);
}

/**
 * Normalize option flags while preventing mutation of defaults.
 * @param {object} options
 * @returns {{ignoreCase:boolean, ignoreWhitespace:boolean, normalizeUnicode:boolean}}
 */
function normalizeOptions(options) {
  if (!options || typeof options !== 'object') {
    return DEFAULT_OPTIONS;
  }

  return {
    ignoreCase: Boolean(options.ignoreCase),
    ignoreWhitespace: Boolean(options.ignoreWhitespace),
    normalizeUnicode: Boolean(options.normalizeUnicode),
  };
}

/**
 * Apply case/whitespace/unicode policies to a candidate string.
 * @param {*} input
 * @param {ReturnType<typeof normalizeOptions>} options
 * @returns {string}
 */
function transformCandidate(input, options) {
  let output = coerceToString(input);

  if (options.ignoreCase) {
    output = output.toLowerCase();
  }

  if (options.ignoreWhitespace) {
    output = output.replace(WHITESPACE_PATTERN, '');
  }

  if (options.normalizeUnicode && output.normalize) {
    output = output.normalize('NFC');
  }

  return output;
}

/**
 * Build a character-frequency map for comparison.
 * @param {string} text
 * @returns {Map<string, number>}
 */
function buildFrequencyMap(text) {
  const frequency = new Map();

  for (const character of text) {
    frequency.set(character, (frequency.get(character) || 0) + 1);
  }

  return frequency;
}

/**
 * Compare two frequency maps for equality.
 * @param {Map<string, number>} left
 * @param {Map<string, number>} right
 */
function mapsAreEqual(left, right) {
  if (left.size !== right.size) return false;

  for (const [character, count] of left.entries()) {
    if (right.get(character) !== count) {
      return false;
    }
  }

  return true;
}

/**
 * Determine whether two inputs are anagrams (identical character counts).
 * Defaults: case-sensitive; whitespace and punctuation are significant.
 * Supported options: { ignoreCase, ignoreWhitespace, normalizeUnicode }.
 * @param {*} a
 * @param {*} b
 * @param {object} [options]
 * @returns {boolean}
 */
function isAnagram(a, b, options) {
  const normalizedOptions = normalizeOptions(options);
  const left = transformCandidate(a, normalizedOptions);
  const right = transformCandidate(b, normalizedOptions);

  if (left.length !== right.length) return false;
  if (left === right) return true;

  const leftFrequency = buildFrequencyMap(left);
  const rightFrequency = buildFrequencyMap(right);

  return mapsAreEqual(leftFrequency, rightFrequency);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { isAnagram };
}
