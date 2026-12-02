// Daily streak rules. Days are local calendar days as 'YYYY-MM-DD'.
export const today = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const dayNumber = (day) => {
  const [y, m, d] = day.split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
};

// Same day: unchanged. Next day: +1. Any gap (or first time): start again at 1.
export function nextStreak(streak, day) {
  if (!streak.day) return { count: 1, day };
  const gap = dayNumber(day) - dayNumber(streak.day);
  if (gap === 0) return streak;
  if (gap === 1) return { count: streak.count + 1, day };
  return { count: 1, day };
}

// What the streak shows today: a missed day means it is already broken.
export function liveStreak(streak, day) {
  if (!streak.day) return 0;
  const gap = dayNumber(day) - dayNumber(streak.day);
  return gap <= 1 ? streak.count : 0;
}
