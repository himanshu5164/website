import { describe, it, expect } from 'vitest';
import { GRAPH_PRESETS, GRAPH_KINDS, GRAPH_CODE, DEFAULT_PRESET, parseGraph, unfit, graphSteps } from './graphlab.js';
import { AVL_PRESETS, AVL_CODE, AVL_DELETE_CODE, avlFrames, avlDeleteFrames } from './avl.js';

const load = (name) => parseGraph(GRAPH_PRESETS[name].text, GRAPH_PRESETS[name].directed);
const last = (kind, preset = DEFAULT_PRESET[kind]) => graphSteps(kind, load(preset)).at(-1);
const row = (frame, key) => frame.rows.find(([k]) => k === key)?.[1];

describe('graph lessons', () => {
  it('visit, measure and join correctly', () => {
    expect(last('bfs').say[1]).toBe('A, B, C, D, E, F');
    expect(last('dfs').say[1]).toBe('A, B, D, E, C, F');
    expect(last('dijkstra').say[2]).toBe('A=0, B=3, C=1, D=8, E=9');
    expect([last('prim').say[1], last('kruskal').say[1]]).toEqual([19, 19]);
    expect(last('floyd').matrix).toEqual([[0, 3, 5, 6], [5, 0, 2, 3], [3, 6, 0, 1], [2, 5, 7, 0]]);
    expect(last('rep').matrix[0]).toEqual([0, 1, 1, 0, 0, 0]);
    expect(row(last('prim'), 'total')).toBe(19);
  });
  it('lights a pseudocode line on every step, for every graph that fits', () => {
    for (const kind of GRAPH_KINDS) {
      const known = GRAPH_CODE[kind].flatMap(([, ...keys]) => keys);
      for (const name of Object.keys(GRAPH_PRESETS)) {
        if (unfit(kind, load(name))) continue;
        for (const f of graphSteps(kind, load(name))) expect(known, `${kind} ${name}`).toContain(f.say[0]);
      }
    }
  });
  it('copes with unjoined points, negative cycles and bad input', () => {
    const split = parseGraph('A-B 1, C-D 2');
    expect(graphSteps('bfs', split).at(-1).say[0]).toBe('endPart');
    expect(graphSteps('prim', split).at(-1).say[0]).toBe('endPart');
    expect(graphSteps('dijkstra', split).some((f) => f.say[0] === 'unreachable')).toBe(true);
    expect(graphSteps('floyd', parseGraph('A-B 1, B-A -3', true)).at(-1).say[0]).toBe('negativeCycle');
    const error = (text) => parseGraph(text).error?.[0];
    expect([error(''), error('AB'), error('A-A'), error('A-B, B-A'), error('A-B, C-D, E-F, G-H, I-J')]).toEqual(['empty', 'format', 'self', 'twice', 'tooManyPoints']);
    expect(unfit('prim', parseGraph('A-B 1', true))).toEqual(['mstDirected']);
    expect(unfit('dijkstra', parseGraph('A-B -1'))).toEqual(['negative']);
  });
});

const inorder = (t) => (t ? [...inorder(t[1]), t[0], ...inorder(t[2])] : []);
const tall = (t) => (t ? 1 + Math.max(tall(t[1]), tall(t[2])) : 0);
const level = (t) => !t || (Math.abs(tall(t[1]) - tall(t[2])) <= 1 && level(t[1]) && level(t[2]));

describe('AVL rotations', () => {
  it.each(['ll', 'rr', 'lr', 'rl'])('%s ends as 20 over 10 and 30', (kind) => {
    const frames = avlFrames(AVL_PRESETS[kind]);
    expect(frames.at(-1).tree).toEqual([20, [10, null, null], [30, null, null]]);
    expect(frames.some((f) => f.say[0] === 'unbalanced' && f.say[3] === kind.toUpperCase())).toBe(true);
    expect(frames.at(-1).rotations).toBe(kind[0] === kind[1] ? 1 : 2);
  });
  it('stays a balanced search tree and lights a code line each step', () => {
    const known = AVL_CODE.flatMap(([, ...keys]) => keys);
    for (const values of [...Object.values(AVL_PRESETS), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [50, 20, 80, 10, 30, 25, 27, 90, 95]]) {
      const frames = avlFrames(values);
      for (const f of frames) expect(known).toContain(f.say[0]);
      for (const f of frames.filter((x) => x.say[0] === 'balanced')) expect(level(f.tree)).toBe(true);
      expect(inorder(frames.at(-1).tree)).toEqual([...values].sort((a, b) => a - b));
    }
  });
});

describe('AVL delete', () => {
  it('stays a balanced search tree down to empty, using every rotation', () => {
    let seed = 11;
    const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    const shuffle = (a) => a.map((v) => [random(), v]).sort((x, y) => x[0] - y[0]).map((p) => p[1]);
    const known = AVL_DELETE_CODE.flatMap(([, ...keys]) => keys);
    const cases = new Set();
    for (let i = 0; i < 300; i++) {
      const values = shuffle(Array.from({ length: 2 + (i % 13) }, (_, k) => k * 2 + 1));
      const targets = shuffle(values);
      const left = new Set(values);
      for (const f of avlDeleteFrames(values, targets)) {
        expect(known).toContain(f.say[0]);
        if (f.say[0] === 'unbalanced') cases.add(f.say[3]);
        if (f.say[0] !== 'done') continue;
        left.delete(f.say[1]);
        expect(level(f.tree), String(values)).toBe(true);
        expect(inorder(f.tree), String(values)).toEqual([...left].sort((a, b) => a - b));
      }
      expect(left.size).toBe(0);
    }
    expect([...cases].sort()).toEqual(['LL', 'LR', 'RL', 'RR']);
  });
  it('says when a value is not there', () => {
    expect(avlDeleteFrames([1, 2], [9]).some((f) => f.say[0] === 'notFound')).toBe(true);
  });
});
