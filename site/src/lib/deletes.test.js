import { describe, it, expect } from 'vitest';
import { rbDeleteFrames, bDeleteFrames, RB_DELETE_CODE, B_DELETE_CODE, BPLUS_DELETE_CODE } from './deletes.js';
import { ORDERS } from './balanced.js';

// repeatable shuffles, so a failure can be run again
let seed = 7;
const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const shuffle = (a) => a.map((v) => [random(), v]).sort((x, y) => x[0] - y[0]).map((p) => p[1]);
const cases = Array.from({ length: 150 }, (_, i) => {
  const values = shuffle(Array.from({ length: 2 + (i % 11) }, (_, k) => k * 3 + 1));
  return [values, shuffle(values)];
});

const inorder = (t) => (t ? [...inorder(t[1]), t[0], ...inorder(t[2])] : []);
const blackHeight = (t, colour, parentRed = false) => {
  if (!t) return 0;
  const red = colour[t[0]] === 'red';
  if (red && parentRed) return NaN;
  const left = blackHeight(t[1], colour, red);
  return left === blackHeight(t[2], colour, red) ? left + (red ? 0 : 1) : NaN;
};

describe('red-black delete', () => {
  it('keeps every colour rule after each delete, down to an empty tree', () => {
    const known = RB_DELETE_CODE.flatMap(([, ...keys]) => keys);
    for (const [values, targets] of cases) {
      const left = new Set(values);
      for (const f of rbDeleteFrames(values, targets)) {
        expect(known).toContain(f.say[0]);
        if (f.say[0] !== 'done') continue;
        left.delete(f.say[1]);
        expect(inorder(f.tree), `${values} - ${targets}`).toEqual([...left].sort((a, b) => a - b));
        if (f.tree) expect(f.colour[f.tree[0]]).toBe('black');
        expect(Number.isNaN(blackHeight(f.tree, f.colour)), `${values} - ${targets}`).toBe(false);
      }
      expect(left.size).toBe(0);
    }
  });
  it('says when a value is not there', () => {
    expect(rbDeleteFrames([1, 2], [9]).some((f) => f.say[0] === 'notFound')).toBe(true);
  });
});

const leaves = (n, depth = 0) => (n.kids ? n.kids.flatMap((k) => leaves(k, depth + 1)) : [{ depth, keys: n.keys }]);
const all = (n) => (n.kids ? n.kids.flatMap((k, i) => [...all(k), ...(i < n.keys.length ? [n.keys[i]] : [])]) : n.keys);
const sizes = (n, root = true) => [{ root, leaf: !n.kids, keys: n.keys.length, kids: n.kids?.length }, ...(n.kids ?? []).flatMap((k) => sizes(k, false))];

describe('B tree and B+ tree delete', () => {
  it.each([false, true])('stay level, ordered and full enough (plus: %s)', (plus) => {
    const known = (plus ? BPLUS_DELETE_CODE : B_DELETE_CODE).flatMap(([, ...keys]) => keys);
    for (const order of ORDERS) {
      for (const [values, targets] of cases) {
        const left = new Set(values);
        const where = `${order}: ${values} - ${targets}`;
        for (const f of bDeleteFrames(values, order, plus, targets)) {
          expect(known).toContain(f.say[0]);
          if (f.say[0] !== 'done') continue;
          left.delete(f.say[1]);
          const sorted = [...left].sort((a, b) => a - b);
          if (!f.tree) {
            expect(sorted, where).toEqual([]);
            continue;
          }
          expect(plus ? leaves(f.tree).flatMap((l) => l.keys) : all(f.tree), where).toEqual(sorted);
          expect(new Set(leaves(f.tree).map((l) => l.depth)).size, where).toBe(1);
          for (const s of sizes(f.tree)) {
            const least = s.root ? 1 : plus && s.leaf ? Math.ceil((order - 1) / 2) : Math.ceil(order / 2) - 1;
            expect(s.keys >= least && s.keys < order, where).toBe(true);
            if (s.kids) expect(s.kids, where).toBe(s.keys + 1);
          }
        }
        expect(left.size).toBe(0);
      }
    }
  });
});
