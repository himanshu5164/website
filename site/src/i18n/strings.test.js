import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

// A repeated key silently replaces the earlier text (it once gave the sorting race the wrong title).
describe('interface strings', () => {
  it('no key is written twice in a language', () => {
    const source = readFileSync(new URL('./strings.js', import.meta.url), 'utf8');
    const repeated = [];
    let seen = new Set();
    for (const line of source.split(/\r?\n/)) {
      if (/^  \w+: \{/.test(line)) seen = new Set();
      const key = line.match(/^    (\w+):/)?.[1];
      if (!key) continue;
      if (seen.has(key)) repeated.push(key);
      seen.add(key);
    }
    expect(repeated).toEqual([]);
  });
});
