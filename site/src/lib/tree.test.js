import { describe, it, expect } from 'vitest';
import { TREE_PRESETS, TREE_ALGOS, TREE_CODE, parseTree, analyse, related, treeFrames, binaryShape, heapTree } from './tree.js';

const tree = parseTree(TREE_PRESETS.binary);
const facts = analyse(tree);

describe('tree terms', () => {
  it('works out depth, height, degree, leaves and relatives', () => {
    expect([facts.depth.H, facts.height.B, facts.height.A, facts.degree.C, facts.maxDegree]).toEqual([3, 2, 3, 1, 2]);
    expect(facts.leaves).toEqual(['D', 'H', 'I', 'G']);
    expect(related(tree, facts, 'ancestors', 'H')).toEqual(['E', 'B', 'A']);
    expect(related(tree, facts, 'siblings', 'D')).toEqual(['E']);
    expect(related(tree, facts, 'subtree', 'B')).toEqual(['D', 'E', 'H', 'I']);
    expect(related(tree, facts, 'down', 'B')).toEqual(['E', 'H']);
  });
  it('rejects text that is not a tree', () => {
    const error = (text) => parseTree(text).error?.[0];
    expect(error('')).toBe('empty');
    expect(error('A: B?')).toBe('name');
    expect(error('A: A')).toBe('self');
    expect(error('A: C\nB: C')).toBe('twoParents');
    expect(error('A: B\nB: A')).toBe('cycle');
    expect(error('A: B\nC: D')).toBe('manyRoots');
    expect(error('R: ' + Array.from({ length: 20 }, (_, i) => `n${i}`).join(' '))).toBe('tooBig');
    expect(error('A: B\nC: D\nD: C')).toBe('cycle');
  });
  it('records walks that end on the right values and light a code line each step', () => {
    for (const kind of TREE_ALGOS) {
      for (const text of Object.values(TREE_PRESETS)) {
        const known = TREE_CODE[kind].flatMap(([, ...keys]) => keys);
        for (const f of treeFrames(kind, parseTree(text))) expect(known, kind).toContain(f.say[0]);
      }
    }
    expect(treeFrames('depth', tree).at(-1).labels.H).toBe('d=3');
    expect(treeFrames('height', tree).at(-1).labels.A).toBe('h=3');
    expect(treeFrames('degree', tree).at(-1).labels.C).toBe('deg 1');
  });
});

describe('tree shapes', () => {
  it('keeps a lone left child on the left and reads a heap level by level', () => {
    const shape = binaryShape(['50', ['30', null, null], null]);
    expect(shape.nodes.map((n) => [n.text, n.column, n.depth])).toEqual([['30', 0, 1], ['50', 1, 0]]);
    expect(heapTree([9, 5, 7, 1])).toEqual([9, [5, [1, null, null], null], [7, null, null]]);
  });
});
