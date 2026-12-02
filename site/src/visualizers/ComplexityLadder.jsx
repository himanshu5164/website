import { useState } from 'react';
import { motion } from 'motion/react';
import Icon from '../components/Icon.jsx';
import { STEP } from '../components/DestinationBoard.jsx';
import { useStore } from '../lib/store.jsx';
import { CLASSES, timeFor, tooSlow } from '../lib/complexity.js';

const SIZES = [10, 20, 100, 1000, 100000, 1000000];
const TEXT = {
  en: {
    title: 'Every complexity, side by side',
    n: 'Input size n',
    example: { one: 'read a[i]', log: 'binary search', n: 'one loop, linear search', nlogn: 'good sorting (merge sort)', n2: 'a loop inside a loop', n3: 'three nested loops', exp: 'try every subset', fact: 'try every order' },
    unit: { instant: 'instant', ms: 'ms', s: 's', min: 'min', h: 'hours', days: 'days', years: 'years', universe: 'longer than the universe has existed' },
    slow: 'too slow',
    ok: 'fits',
    cap: 'Time at about 10^8 steps per second. Judges usually allow 1 to 2 seconds.',
  },
  hinglish: {
    title: 'Saari complexities, ek saath',
    n: 'Input size n',
    example: { one: 'a[i] padhna', log: 'binary search', n: 'ek loop, linear search', nlogn: 'achhi sorting (merge sort)', n2: 'loop ke andar loop', n3: 'teen nested loops', exp: 'har subset try karna', fact: 'har order try karna' },
    unit: { instant: 'turant', ms: 'ms', s: 's', min: 'min', h: 'ghante', days: 'din', years: 'saal', universe: 'universe ki umar se bhi zyaada' },
    slow: 'bahut slow',
    ok: 'chalega',
    cap: 'Lagbhag 10^8 steps per second ke hisaab se time. Judges aksar 1 se 2 second dete hain.',
  },
};

// Indian digit grouping for readable counts; huge counts as powers of ten.
const count = (x) => (!Number.isFinite(x) ? '∞' : x >= 1e15 ? `10^${Math.round(Math.log10(x))}` : Math.round(x).toLocaleString('en-IN'));

export default function ComplexityLadder() {
  const { lang } = useStore();
  const L = TEXT[lang];
  const [i, setI] = useState(2);
  const n = SIZES[i];
  const maxLog = 30; // bars are on a log scale up to 10^30 steps
  return (
    <figure className="widget ladder-widget">
      <p className="widget-title">{L.title}</p>
      <label className="race-size">
        <span>
          {L.n}: <strong className="num">{n.toLocaleString('en-IN')}</strong>
        </span>
        <input type="range" min={0} max={SIZES.length - 1} step={1} value={i} onChange={(e) => setI(Number(e.target.value))} aria-valuetext={n.toLocaleString('en-IN')} />
      </label>
      <ol className="ladder-rows">
        {CLASSES.map((c) => {
          const steps = c.steps(n);
          const time = timeFor(steps);
          const slow = tooSlow(steps);
          const width = Number.isFinite(steps) ? Math.min(1, Math.log10(steps + 1) / maxLog) : 1;
          return (
            <li key={c.id} className={`ladder-row${slow ? ' is-slow' : ''}`}>
              <span className="ladder-label">{c.label}</span>
              <span className="ladder-ex">{L.example[c.id]}</span>
              <span className="ladder-bar" aria-hidden="true">
                <motion.span className="ladder-fill" initial={false} animate={{ scaleX: Math.max(width, 0.02) }} transition={STEP} />
              </span>
              <span className="ladder-steps num">{count(steps)}</span>
              <span className="ladder-time">
                {time.value === null ? L.unit[time.unit] : `${time.value.toLocaleString('en-IN')} ${L.unit[time.unit]}`}
                <span className={`ladder-verdict${slow ? ' is-bad' : ' is-good'}`}>
                  <Icon name={slow ? 'cross' : 'check'} size={14} /> {slow ? L.slow : L.ok}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
      <figcaption className="widget-caption">{L.cap}</figcaption>
    </figure>
  );
}
