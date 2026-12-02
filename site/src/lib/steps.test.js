import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { sortSteps, binarySearchSteps, palindromeSteps, factorialSteps, linearSearchSteps, insertSteps, deleteSteps, binaryWorstCase, wherePos, listPlan } from './steps.js';
import { normalizeOutput, sameOutput } from './judge.js';

const prices = [5, 12, 18, 23, 37, 41, 59, 64, 78, 90];

describe('binarySearchSteps', () => {
  it('matches the dry run in chapter 2 (search 41)', () => {
    const s = binarySearchSteps(prices, 41);
    expect(s.map(({ low, high, mid, value, decision }) => [low, high, mid, value, decision])).toEqual([
      [0, 9, 4, 37, 'right'],
      [5, 9, 7, 64, 'left'],
      [5, 6, 5, 41, 'found'],
    ]);
  });
  it('matches Appendix B (search 18)', () => {
    expect(binarySearchSteps(prices, 18).map((s) => [s.low, s.high, s.mid, s.value, s.decision])).toEqual([
      [0, 9, 4, 37, 'left'],
      [0, 3, 1, 12, 'right'],
      [2, 3, 2, 18, 'found'],
    ]);
  });
  it('ends with a "missing" step when the value is absent', () => {
    const s = binarySearchSteps(prices, 50);
    expect(s.at(-1).decision).toBe('missing');
    expect(s.at(-1).low).toBeGreaterThan(s.at(-1).high);
  });
  // The highlighted line must be the real line in the book's program.
  const lineOf = (file, n) => readFileSync(new URL(`../../../code/ch02/${file}`, import.meta.url), 'utf8').split(/\r?\n/)[n - 1];
  it('points at the right code lines in code/ch02/04_binary_search.cpp', () => {
    const s = binarySearchSteps(prices, 41);
    expect(lineOf('04_binary_search.cpp', s[0].line)).toContain('low = mid + 1');
    expect(lineOf('04_binary_search.cpp', s[1].line)).toContain('high = mid - 1');
    expect(lineOf('04_binary_search.cpp', s[2].line)).toContain('return mid');
    expect(lineOf('04_binary_search.cpp', binarySearchSteps(prices, 50).at(-1).line)).toContain('return -1');
  });
  it('points at the right code lines in code/ch02/03_linear_search.cpp', () => {
    const s = linearSearchSteps([42, 7, 19, 88], 88);
    expect(lineOf('03_linear_search.cpp', s[0].line)).toContain('if (a[i] == target)');
    expect(lineOf('03_linear_search.cpp', s.at(-1).line)).toContain('return i');
    expect(lineOf('03_linear_search.cpp', linearSearchSteps([1], 9).at(-1).line)).toContain('return -1');
  });
});

describe('worst-case counts match code/ch02/05_count_steps.out', () => {
  it.each([[10, 4], [100, 7], [1000, 10], [100000, 17], [1000000, 20]])('n=%i -> %i', (n, steps) => {
    expect(binaryWorstCase(n)).toBe(steps);
    if (n <= 1000) {
      const a = Array.from({ length: n }, (_, i) => 2 * i);
      expect(binarySearchSteps(a, 2 * n).filter((x) => x.decision !== 'missing')).toHaveLength(steps);
    }
  });
});

describe('linearSearchSteps', () => {
  it('checks boxes until it finds the target', () => {
    const s = linearSearchSteps([42, 7, 19, 88, 3, 56], 88);
    expect(s.map((x) => x.i)).toEqual([0, 1, 2, 3]);
    expect(s.at(-1).found).toBe(true);
  });
  it('checks every box when the target is missing', () => {
    const s = linearSearchSteps([1, 2, 3], 9);
    expect(s).toHaveLength(4);
    expect(s.at(-1)).toMatchObject({ done: true, found: false });
  });
});

describe('insert and delete shift elements one by one', () => {
  it('insert matches code/ch02/02_insert_delete.out line 1', () => {
    const s = insertSteps([10, 20, 30, 40], 1, 15);
    expect(s.at(-1).array).toEqual([10, 15, 20, 30, 40]);
    expect(s.filter((x) => x.kind === 'shift')).toHaveLength(3);
  });
  it('delete matches line 2', () => {
    const s = deleteSteps([10, 15, 20, 30, 40], 3);
    expect(s.at(-1).array).toEqual([10, 15, 20, 40]);
    expect(s.filter((x) => x.kind === 'shift')).toHaveLength(1);
  });
});

describe('judge output comparison (same rule as code/check.mjs)', () => {
  it('ignores CRLF and trailing spaces', () => {
    expect(normalizeOutput('5 4 3 \r\n')).toBe('5 4 3');
    expect(sameOutput('YES\n', 'YES')).toBe(true);
  });
  it('does not ignore real differences', () => {
    expect(sameOutput('1 2', '1  2')).toBe(false);
    expect(sameOutput('Yes', 'YES')).toBe(false);
  });
});

describe('palindromeSteps', () => {
  it('racecar: three matching pairs, then yes', () => {
    expect(palindromeSteps('racecar').map((s) => [s.kind, s.i, s.j])).toEqual([
      ['start', 0, 6],
      ['match', 0, 6],
      ['match', 1, 5],
      ['match', 2, 4],
      ['yes', 3, 3],
    ]);
  });
  it('riya: stops at the first mismatch', () => {
    expect(palindromeSteps('riya').at(-1)).toMatchObject({ kind: 'mismatch', i: 0, j: 3 });
  });
  it('one letter is a palindrome with no comparisons', () => {
    expect(palindromeSteps('a').map((s) => s.kind)).toEqual(['start', 'yes']);
  });
  it('highlights the real lines of the book program', () => {
    const src = readFileSync(new URL('../../../code/ch03/03_palindrome.cpp', import.meta.url), 'utf8').split(/\r?\n/);
    expect(src[9 - 1]).toContain('int j = s.size() - 1;');
    expect(src[12 - 1]).toContain('return false;');
    expect(src[14 - 1]).toContain('i = i + 1;');
    expect(src[17 - 1]).toContain('return true;');
  });
});

describe('factorialSteps', () => {
  it('factorial(4): three calls down, the base case, three returns, done', () => {
    const s = factorialSteps(4);
    expect(s.map((x) => [x.kind, x.stack.length])).toEqual([
      ['call', 1],
      ['call', 2],
      ['call', 3],
      ['base', 4],
      ['return', 3],
      ['return', 2],
      ['return', 1],
      ['done', 0],
    ]);
    expect(s.filter((x) => x.kind === 'return').map((x) => x.value)).toEqual([2, 6, 24]);
    expect(s.at(-1).value).toBe(24);
  });
  it('factorial(1) is the base case at once', () => {
    expect(factorialSteps(1).map((x) => x.kind)).toEqual(['base', 'done']);
  });
  it('highlights the real lines of the book program', () => {
    const src = readFileSync(new URL('../../../code/ch04/02_factorial.cpp', import.meta.url), 'utf8').split(/\r?\n/);
    expect(src[7 - 1]).toContain('return 1;');
    expect(src[9 - 1]).toContain('factorial(n - 1)');
    expect(src[10 - 1]).toContain('return n * smaller;');
  });
});

describe('sortSteps', () => {
  const mixed = [38, 27, 43, 3, 9, 82, 51, 16];
  const sorted = [...mixed].sort((x, y) => x - y);
  const count = (kind, input) => sortSteps(kind, input).at(-1).comparisons;
  for (const kind of ['bubble', 'insertion', 'merge']) {
    it(`${kind} ends sorted and every frame keeps the same numbers`, () => {
      const frames = sortSteps(kind, mixed);
      expect(frames.at(-1).a).toEqual(sorted);
      for (const f of frames) expect([...f.a].sort((x, y) => x - y)).toEqual(sorted);
    });
  }
  it('counts match the book: reversed input, and the quick exit on sorted input', () => {
    expect(count('bubble', [4, 3, 2, 1])).toBe(6);
    expect(count('merge', [4, 3, 2, 1])).toBe(4);
    expect(count('bubble', sorted)).toBe(7);
    expect(count('insertion', sorted)).toBe(7);
  });
});

describe('insert and delete places', () => {
  it('finds the beginning, the end and any position, and the walk to it', () => {
    expect(wherePos(4, 'add', 'end', 0)).toBe(4);
    expect(wherePos(5, 'del', 'end', 0)).toBe(4);
    expect(wherePos(4, 'add', 'any', 9)).toBe(4);
    expect(listPlan(3, 'add', 'begin', 2)).toEqual({ k: 0, path: [] });
    expect(listPlan(3, 'add', 'end', 0)).toEqual({ k: 3, path: [0, 1, 2] });
    expect(listPlan(3, 'del', 'any', 1)).toEqual({ k: 1, path: [0, 1] });
    expect(listPlan(1, 'del', 'end', 0)).toEqual({ k: 0, path: [0] });
  });
});
