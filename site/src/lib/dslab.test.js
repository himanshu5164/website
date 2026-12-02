import { describe, it, expect } from 'vitest';
import { DS_LESSONS, readValues, lessonCode, parsePoly } from './dslab.js';

const run = (id, change = {}) => {
  const lesson = DS_LESSONS[id];
  const values = readValues(lesson, { ...lesson.def, ...change });
  return { lesson, values, frames: lesson.gen(values) };
};
const last = (id, change) => run(id, change).frames.at(-1);
const texts = (frames) => frames.map((f) => f.state).join(' | ');

// every combination of the pick fields, with the first, middle and last number for the rest
function* variants(lesson) {
  const picks = lesson.fields.filter((f) => f.type === 'pick');
  const combos = picks.reduce((all, f) => all.flatMap((c) => f.options.map(([key]) => ({ ...c, [f.id]: key }))), [{}]);
  for (const combo of combos) {
    yield combo;
    for (const f of lesson.fields.filter((g) => g.type === 'int' && g.show?.({ ...lesson.def, ...combo }))) for (const n of [f.min, Math.round((f.min + f.max) / 2), f.max]) yield { ...combo, [f.id]: n };
  }
}

describe('every lesson', () => {
  it.each(Object.keys(DS_LESSONS))('%s runs, lights a code line and speaks both languages', (id) => {
    const lesson = DS_LESSONS[id];
    for (const change of variants(lesson)) {
      let result;
      try {
        result = run(id, change);
      } catch (e) {
        // a position or size that does not fit must come with a message, never a crash
        expect(e.say?.en, `${id} ${JSON.stringify(change)}: ${e.message}`).toBeTruthy();
        continue;
      }
      const rows = lessonCode(lesson, result.values);
      // the code panel keys each line by its text, so two lines must never read the same
      expect(new Set(rows.map(([text]) => text)).size, `${id} repeats a code line`).toBe(rows.length);
      const known = rows.flatMap(([, ...keys]) => keys);
      expect(result.frames.length, id).toBeGreaterThan(1);
      expect(result.frames.length, id).toBeLessThan(300);
      for (const f of result.frames) {
        expect(known, `${id} ${JSON.stringify(change)} ${f.key}`).toContain(f.key);
        expect(f.say.en && f.say.hi && Array.isArray(f.scene) && f.scene.length > 0).toBeTruthy();
      }
    }
  });
});

describe('lesson results', () => {
  it('moves values for an array insert and delete', () => {
    expect(last('array', { op: 'insert', where: 'begin', value: 15 }).state).toBe('15 10 20 30 40');
    expect(last('array', { op: 'insert', where: 'end', value: 50 }).state).toBe('10 20 30 40 50');
    expect(last('array', { op: 'delete', where: 'begin' }).state).toBe('20 30 40 50');
    expect(last('array', { op: 'delete', where: 'any', pos: 2 }).state).toBe('10 20 40 50');
  });
  it('finds addresses like the C++ program', () => {
    const f = last('address');
    expect(f.rows[0][1]).toBe(1024);
    const column = run('address').frames.find((x) => x.key === 'colAddr');
    expect(column.rows[0][1]).toBe(1028);
  });
  it('searches', () => {
    expect(last('linear').state).toBe('found at 3');
    expect(last('linear', { target: 5 }).state).toBe('not found');
    expect(last('binary').state).toBe('found at 5');
    expect(last('binary', { target: 6 }).state).toBe('not found');
    expect(last('indexed').state).toBe('found at 6');
    expect(last('indexed', { target: 7 }).state).toBe('not found');
  });
  it('stops a sequential search early on a sorted list', () => {
    expect(last('sequential', { target: 23 }).state).toBe('found at 3');
    const early = run('sequential').frames;
    expect(early.at(-1).key).toBe('early');
    expect(early.at(-1).state).toBe('not found');
    expect(early.filter((f) => f.key === 'check')).toHaveLength(4);
    expect(run('sequential', { target: 99 }).frames.at(-1).key).toBe('missing');
    expect(last('sequential', { list: '30 10 20', target: 20 }).state).toBe('found at 1');
  });
  it('works out recursion', () => {
    expect(last('recursion').state).toBe('6');
    expect(last('recursion', { kind: 'fibonacci', n: 5 }).state).toBe('5');
    expect(() => run('recursion', { kind: 'fibonacci', n: 6 })).toThrow();
  });
  it('changes linked lists', () => {
    expect(last('list', { op: 'insert', where: 'any', pos: 2, value: 25 }).state).toBe('10 → 20 → 25 → 30');
    expect(last('list', { op: 'insert', where: 'begin', value: 5 }).state).toBe('5 → 10 → 20 → 30');
    expect(last('list', { op: 'delete', where: 'end' }).state).toBe('10 → 20');
    expect(last('list', { kind: 'circular', op: 'delete', where: 'begin' }).state).toBe('20 → 30');
    expect(last('list', { op: 'search', value: 30 }).state).toBe('found at 2');
  });
  it('adds polynomials', () => {
    expect(parsePoly('5x^2 + 4x + 2')).toEqual([[2, 5], [1, 4], [0, 2]]);
    expect(parsePoly('x^2 - 3')).toEqual([[2, 1], [0, -3]]);
    expect(last('poly').state).toBe('3x^3 + 7x^2 + 4x + 3');
    expect(last('poly', { a: 'x + 1', b: '-x + 2' }).state).toBe('3');
    expect(() => run('poly', { a: 'hello', b: '1' })).toThrow();
  });
  it('reports overflow and underflow', () => {
    const keys = (id, change) => run(id, change).frames.map((f) => f.key);
    expect(keys('stack')).toEqual(expect.arrayContaining(['overflow', 'underflow', 'peek']));
    expect(keys('twostack')).toEqual(expect.arrayContaining(['overflow']));
    expect(keys('queue')).toContain('overflow');
    expect(keys('queue')).toContain('underflow');
    expect(keys('queue', { kind: 'circular' })).not.toContain('overflow');
    expect(keys('deque', { ops: 'delfront' })).toContain('underflow');
    expect(keys('pqueue', { ops: 'remove' })).toContain('underflow');
  });
  it('converts and evaluates expressions', () => {
    expect(last('infix').state).toBe('KL+MN*-OP^W*+');
    expect(last('infix', { expr: 'A^B^C' }).state).toBe('ABC^^');
    expect(last('infix', { expr: 'a*(b+c)/d' }).state).toBe('abc+*d/');
    expect(last('postfix').state).toBe('10');
    expect(last('postfix', { expr: '9 2 -' }).state).toBe('7');
    expect(() => run('postfix', { expr: '2 +' })).toThrow();
    expect(() => run('postfix', { expr: '1 0 /' })).toThrow();
    expect(() => run('infix', { expr: '(A+B' })).toThrow();
  });
  it('orders a priority queue and deque', () => {
    expect(last('pqueue').state).toBe('20 30');
    expect(last('deque').state).toBe('20');
  });
  it('hashes with each way of handling collisions', () => {
    expect(last('hash').rows[1][1]).toBe(4);
    expect(last('hash', { method: 'chain' }).rows[0][1]).toBe(7);
    const quad = run('hash', { method: 'quad', list: '1 8 15 22 29 36 43 50' }).frames;
    expect(quad.some((f) => f.key === 'full')).toBe(true);
  });
  it('keeps a heap in order and searches a tree', () => {
    const f = last('heap', { removes: 0 });
    expect(f.state.split(' ')[0]).toBe('50');
    const tree = last('bst', { op: 'insert', value: 35 }).scene[0].tree;
    expect(JSON.stringify(tree)).toContain('35');
    expect(last('bst', { op: 'search', value: 99 }).key).toBe('missing');
  });
  it('counts the work of each loop shape', () => {
    const ops = (kind, n) => run('bigo', { kind, n }).frames.at(-1).rows[0][1];
    expect(ops('constant', 9)).toBe(1);
    expect(ops('linear', 6)).toBe(6);
    expect(ops('quadratic', 5)).toBe(25);
    expect(ops('halving', 8)).toBe(4);
    expect(ops('halving', 12)).toBe(4);
    expect(ops('nlogn', 8)).toBe(32);
  });
  it('grows and races', () => {
    const grow = run('growth', { n: 16 }).frames;
    expect(grow.slice(0, 5).map((f) => f.state)).toEqual(['1', '4', '16', '64', '256']);
    const race = run('race', { n: 1000 }).frames;
    expect(race.at(-1).rows[2][1]).toBe(10);
    expect(run('race', { n: 100000 }).frames.filter((f) => f.key === 'lin')).toHaveLength(5);
  });
  it('shows the best, average and worst case', () => {
    const steps = (c) => run('cases', { case: c }).frames.at(-1).state;
    expect(steps('best')).toBe('1 comparison');
    expect(steps('average')).toBe('4 comparisons');
    expect(steps('worst')).toBe('6 comparisons');
    expect(steps('missing')).toBe('6 comparisons');
  });
  it('turns characters into numbers and back', () => {
    const f = run('chars').frames;
    expect(f.filter((x) => x.key === 'code').map((x) => x.state)).toEqual(['c = 99', 'a = 97', 'b = 98']);
    expect(last('chars', { word: 'Ab', op: 'upper' }).scene[1].items.map((c) => c.v)).toEqual(['A', 'B']);
    expect(() => run('chars', { word: 'two words' })).toThrow();
    expect(() => run('chars', { word: 'abcdefghi' })).toThrow();
  });
  it('checks palindromes and counts letters', () => {
    expect(last('palindrome').state).toBe('palindrome');
    expect(last('palindrome', { word: 'Level' }).state).toBe('palindrome');
    expect(last('palindrome', { word: 'hello' }).state).toBe('not a palindrome');
    expect(last('palindrome', { word: 'a' }).state).toBe('palindrome');
    expect(last('letters').state).toBe('a = 3');
    expect(last('letters', { word: 'xyzz' }).state).toBe('z = 2');
  });
  it('shows what it cannot do', () => {
    expect(() => readValues(DS_LESSONS.linear, { list: '1', target: 1 })).toThrow();
    expect(() => readValues(DS_LESSONS.stack, { cap: 9, ops: 'push 1' })).toThrow();
    expect(texts(run('stack').frames)).toContain('overflow');
  });
});
