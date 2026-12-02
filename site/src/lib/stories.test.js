import { describe, it, expect } from 'vitest';
import { STORY_CODE, parseNumbers } from './storyCode.js';
import { WALKS, SORTS, sortFrames, walkFrames, deleteFrames, layout, DELETES } from './stories.js';

describe('sorting stories', () => {
  const inputs = [[38, 27, 43, 3, 9, 82, 16], [1, 2, 3, 4], [9, 7, 5, 3, 1], [170, 45, 75, 90, 2, 802, 24], [5]];
  it.each(SORTS)('%s ends sorted and never loses a value', (kind) => {
    for (const input of inputs) {
      const frames = sortFrames(kind, input);
      const sorted = [...input].sort((x, y) => x - y);
      expect(frames.at(-1).a).toEqual(sorted);
      for (const f of frames) expect([...f.a].sort((x, y) => x - y)).toEqual(sorted);
    }
  });
});

describe('tree stories', () => {
  it('visits the nodes in each traversal order', () => {
    const order = (kind) => walkFrames(kind).at(-1).out.join(' ');
    expect(order('preorder')).toBe('50 30 20 40 70 60');
    expect(order('inorder')).toBe('20 30 40 50 60 70');
    expect(order('postorder')).toBe('20 40 30 60 70 50');
    expect(order('level')).toBe('50 30 70 20 40 60');
  });
  it('deletes each sample node and keeps search-tree order', () => {
    for (const target of DELETES) {
      const values = layout(deleteFrames(target).at(-1).tree).nodes.map((n) => n.value);
      expect(values).toEqual([20, 30, 40, 50, 60, 70].filter((v) => v !== target));
    }
  });
});

describe('story pseudocode and own numbers', () => {
  it('lights a pseudocode line on every step', () => {
    const stories = [
      ...SORTS.map((k) => [k, sortFrames(k, [38, 27, 43, 3, 9, 82, 16])]),
      ...WALKS.map((k) => [k, walkFrames(k)]),
      ...DELETES.map((d) => ['delete', deleteFrames(d)]),
    ];
    for (const [name, frames] of stories) {
      const known = STORY_CODE[name].flatMap(([, ...keys]) => keys);
      for (const f of frames) if (f.say[0] !== 'start') expect(known, name).toContain(f.say[0]);
    }
  });
  it('accepts only a few different small whole numbers', () => {
    expect(parseNumbers(' 5, 2  9 ')).toEqual([5, 2, 9]);
    for (const bad of ['', '5', '1 1', '1 -2', '1 2.5', '1 1000', '1 2 3 4 5 6 7 8 9']) expect(parseNumbers(bad), bad).toBeNull();
  });
});
