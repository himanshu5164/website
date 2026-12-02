import { describe, it, expect } from 'vitest';
import { RB_PRESETS, RB_CODE, B_PRESETS, B_CODE, BPLUS_CODE, ORDERS, rbFrames, bFrames, bShape } from './balanced.js';

const inorder = (t) => (t ? [...inorder(t[1]), t[0], ...inorder(t[2])] : []);
// black nodes on every way down, or NaN when two ways differ or a red node has a red child
const blackHeight = (t, colour, parentRed = false) => {
  if (!t) return 0;
  const red = colour[t[0]] === 'red';
  if (red && parentRed) return NaN;
  const left = blackHeight(t[1], colour, red);
  return left === blackHeight(t[2], colour, red) ? left + (red ? 0 : 1) : NaN;
};
const many = [[...Array(12).keys()], [...Array(12).keys()].reverse(), [50, 20, 80, 10, 30, 70, 90, 25, 27, 26]];

describe('red-black tree', () => {
  it('keeps every colour rule after each insert and lights a code line', () => {
    const known = RB_CODE.flatMap(([, ...keys]) => keys);
    for (const values of [...Object.values(RB_PRESETS), ...many]) {
      const frames = rbFrames(values);
      for (const f of frames) expect(known).toContain(f.say[0]);
      for (const f of frames.filter((x) => x.say[0] === 'done')) {
        expect(f.colour[f.tree[0]]).toBe('black');
        expect(blackHeight(f.tree, f.colour)).toBeGreaterThan(0);
      }
      expect(inorder(frames.at(-1).tree)).toEqual([...values].sort((a, b) => a - b));
    }
  });
  it('uses the expected rotations for each case', () => {
    expect(rbFrames(RB_PRESETS.recolour).at(-1).rotations).toBe(0);
    expect(rbFrames(RB_PRESETS.ll).at(-1).rotations).toBe(1);
    expect(rbFrames(RB_PRESETS.lr).at(-1).rotations).toBe(2);
    expect(rbFrames(RB_PRESETS.rl).at(-1).tree).toEqual([20, [10, null, null], [30, null, null]]);
  });
});

const leaves = (n, depth = 0) => (n.kids ? n.kids.flatMap((k) => leaves(k, depth + 1)) : [{ depth, keys: n.keys }]);
const all = (n) => (n.kids ? n.kids.flatMap((k, i) => [...all(k), ...(i < n.keys.length ? [n.keys[i]] : [])]) : n.keys);
const widest = (n) => Math.max(n.keys.length, ...(n.kids ?? []).map(widest));

describe('B tree and B+ tree', () => {
  it.each([false, true])('stay level, ordered and within the order (plus: %s)', (plus) => {
    const known = (plus ? BPLUS_CODE : B_CODE).flatMap(([, ...keys]) => keys);
    for (const order of ORDERS) {
      for (const values of [B_PRESETS, ...many]) {
        const so = [];
        for (const f of bFrames(values, order, plus)) {
          expect(known).toContain(f.say[0]);
          if (f.say[0] !== 'done') continue;
          so.push(f.say[1]);
          const sorted = [...so].sort((a, b) => a - b);
          expect(new Set(leaves(f.tree).map((l) => l.depth)).size).toBe(1);
          expect(widest(f.tree)).toBeLessThan(order);
          expect(plus ? leaves(f.tree).flatMap((l) => l.keys) : all(f.tree)).toEqual(sorted);
        }
      }
    }
  });
  it('splits 10 20 30 with 20 going up, and links B+ leaves', () => {
    expect(bFrames([10, 20, 30], 3).at(-1).tree.keys).toEqual([20]);
    const plus = bFrames([10, 20, 30], 3, true).at(-1).tree;
    expect(leaves(plus).map((l) => l.keys)).toEqual([[10], [20, 30]]);
    expect(bShape(plus, true).edges.filter((e) => e.link)).toHaveLength(1);
  });
});
