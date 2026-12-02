// The common complexity classes, with step counts and real-time estimates.
// Rule of thumb from chapter 2: about 10^8 simple steps per second.
export const STEPS_PER_SECOND = 1e8;

const factorial = (n) => {
  let r = 1;
  for (let i = 2; i <= n; i++) {
    r *= i;
    if (!Number.isFinite(r)) return Infinity;
  }
  return r;
};

// Ordered from slowest-growing to fastest-growing.
export const CLASSES = [
  { id: 'one', label: 'O(1)', steps: () => 1 },
  { id: 'log', label: 'O(log n)', steps: (n) => Math.max(1, Math.ceil(Math.log2(n))) },
  { id: 'n', label: 'O(n)', steps: (n) => n },
  { id: 'nlogn', label: 'O(n log n)', steps: (n) => n * Math.max(1, Math.ceil(Math.log2(n))) },
  { id: 'n2', label: 'O(n²)', steps: (n) => n * n },
  { id: 'n3', label: 'O(n³)', steps: (n) => n ** 3 },
  { id: 'exp', label: 'O(2ⁿ)', steps: (n) => 2 ** n },
  { id: 'fact', label: 'O(n!)', steps: factorial },
];

const AGE_OF_UNIVERSE_YEARS = 1.38e10;

// steps -> { value, unit } where unit is one of: instant, ms, s, min, h, days, years, universe
export function timeFor(steps) {
  if (!Number.isFinite(steps)) return { value: null, unit: 'universe' };
  const s = steps / STEPS_PER_SECOND;
  if (s < 0.001) return { value: null, unit: 'instant' };
  if (s < 1) return { value: Math.round(s * 1000), unit: 'ms' };
  if (s < 60) return { value: Math.round(s), unit: 's' };
  if (s < 3600) return { value: Math.round(s / 60), unit: 'min' };
  if (s < 86400) return { value: Math.round(s / 3600), unit: 'h' };
  const years = s / (86400 * 365);
  if (years < 1) return { value: Math.round(s / 86400), unit: 'days' };
  if (years < AGE_OF_UNIVERSE_YEARS) return { value: Math.round(years), unit: 'years' };
  return { value: null, unit: 'universe' };
}

// Judges usually allow 1 to 2 seconds.
export const tooSlow = (steps) => !Number.isFinite(steps) || steps / STEPS_PER_SECOND > 2;
