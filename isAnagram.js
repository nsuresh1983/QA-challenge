// isAnagram.js
// Simple isAnagram implementation with optional policies
function normalizeString(s, options = {}) {
  if (s === null || s === undefined) return '';
  let out = String(s);
  if (options.ignoreCase) out = out.toLowerCase();
  if (options.ignoreWhitespace) out = out.replace(/\s+/g, '');
  if (options.normalizeUnicode) out = out.normalize('NFC');
  return out;
}

function charFrequencyMap(str) {
  const map = new Map();
  for (const ch of str) {
    map.set(ch, (map.get(ch) || 0) + 1);
  }
  return map;
}

/**
 * Return true if `a` and `b` are anagrams (same characters with the same multiplicities).
 * Defaults: case-sensitive; whitespace and punctuation count as characters.
 * Options supported: { ignoreCase, ignoreWhitespace, normalizeUnicode }
 */
function isAnagram(a, b, options = {}) {
  const s1 = normalizeString(a, options);
  const s2 = normalizeString(b, options);

  if (s1.length !== s2.length) return false;

  const m1 = charFrequencyMap(s1);
  const m2 = charFrequencyMap(s2);

  if (m1.size !== m2.size) return false;

  for (const [k, v] of m1.entries()) {
    if (m2.get(k) !== v) return false;
  }
  return true;
}

// export for node
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { isAnagram };
}
