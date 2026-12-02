import { describe, it, expect } from 'vitest';
import { CLASSES, timeFor, tooSlow } from './complexity.js';

const byId = Object.fromEntries(CLASSES.map((c) => [c.id, c]));

describe('step counts match code/ch02/06_growth.out', () => {
  it.each([
    [8, 3, 24, 64],
    [16, 4, 64, 256],
    [32, 5, 160, 1024],
  ])('n=%i', (n, log, nlogn, sq) => {
    expect(byId.one.steps(n)).toBe(1);
    expect(byId.log.steps(n)).toBe(log);
    expect(byId.n.steps(n)).toBe(n);
    expect(byId.nlogn.steps(n)).toBe(nlogn);
    expect(byId.n2.steps(n)).toBe(sq);
  });
  it('exponential and factorial', () => {
    expect(byId.exp.steps(10)).toBe(1024);
    expect(byId.fact.steps(5)).toBe(120);
    expect(byId.fact.steps(1000)).toBe(Infinity);
  });
});

describe('time estimates at 10^8 steps per second', () => {
  it('reads like a person would say it', () => {
    expect(timeFor(1e3)).toEqual({ value: null, unit: 'instant' });
    expect(timeFor(5e7)).toEqual({ value: 500, unit: 'ms' });
    expect(timeFor(1e8)).toEqual({ value: 1, unit: 's' });
    expect(timeFor(1e12)).toEqual({ value: 3, unit: 'h' });
    expect(timeFor(2 ** 100).unit).toBe('universe');
  });
  it('flags anything over 2 seconds as too slow for a judge', () => {
    expect(tooSlow(1e8)).toBe(false);
    expect(tooSlow(1e12)).toBe(true);
    expect(tooSlow(Infinity)).toBe(true);
  });
});
