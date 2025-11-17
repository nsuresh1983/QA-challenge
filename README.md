## QA Lead Challenge — isAnagram

This repository holds a small `isAnagram` utility and the accompanying Jest suite used in the QA Lead home assessment.

### Project Layout
- `isAnagram.js` – Core function supporting `ignoreCase`, `ignoreWhitespace`, and `normalizeUnicode`.
- `__tests__/isAnagram.test.js` – Jest suite covering defaults, option combinations, Unicode normalization, and coercion edge cases.
- `package.json`, `package-lock.json` – Node 16+ project config.
- `.github/workflows/ci.yml` – GitHub Actions workflow that runs the Jest suite on Node 16 and 18.

### Getting Started
```bash
git clone <repo-url>
cd qvac_challenge
npm install
npm run test
```

> Note: If `npm test` fails with a missing dependency (e.g., `@jest/test-sequencer`), run `npm install` to refresh local modules.

### Testing Notes
- **Deterministic inputs**: Fixtures rely on familiar anagram pairs for readability.
- **Behavior groupings**: Tests nest by option area (case, whitespace, punctuation, unicode, edge inputs) to flag regressions quickly.
- **Edge cases**: Includes nullish coercion, numeric inputs, duplicate character multiplicity, and empty-string handling.

### Contributing
1. Branch from `main`.
2. Update both implementation and tests as needed.
3. Run `npm test`.
4. Open a pull request summarizing the change and coverage.

### License
MIT
