import { describe, it, expect } from 'vitest';
import { nextStreak, liveStreak, today } from './xp.js';

describe('daily streak', () => {
  it('starts at 1', () => expect(nextStreak({ count: 0, day: null }, '2026-11-28')).toEqual({ count: 1, day: '2026-11-28' }));
  it('does not grow twice on the same day', () => {
    const s = { count: 3, day: '2026-11-28' };
    expect(nextStreak(s, '2026-11-28')).toBe(s);
  });
  it('grows on the next day, across a month end', () => expect(nextStreak({ count: 3, day: '2026-11-30' }, '2026-12-01')).toEqual({ count: 4, day: '2026-12-01' }));
  it('restarts after a missed day', () => expect(nextStreak({ count: 9, day: '2026-11-25' }, '2026-11-28')).toEqual({ count: 1, day: '2026-11-28' }));
  it('shows 0 once a day is missed, without waiting for the next activity', () => {
    expect(liveStreak({ count: 5, day: '2026-11-27' }, '2026-11-28')).toBe(5);
    expect(liveStreak({ count: 5, day: '2026-11-26' }, '2026-11-28')).toBe(0);
  });
  it('formats local dates', () => expect(today(new Date(2026, 0, 5))).toBe('2026-01-05'));
});
