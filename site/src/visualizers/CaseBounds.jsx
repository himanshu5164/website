import { useState } from 'react';
import { motion } from 'motion/react';
import { STEP } from '../components/DestinationBoard.jsx';
import { useStore } from '../lib/store.jsx';

const SEATS = [42, 7, 19, 88, 3, 56];
const N = SEATS.length;
// Linear search on the same seats as 2.1: how many boxes it checks for each case.
const CASES = [
  { id: 'best', target: 42, steps: 1 },
  { id: 'average', target: 19, steps: 3 },
  { id: 'worst', target: 100, steps: N },
];
const TEXT = {
  en: {
    title: 'Best, average and worst case',
    find: (t) => `Find ${t}`,
    case: { best: 'Best case', average: 'Average case', worst: 'Worst case' },
    say: {
      best: 'It is in the first box: 1 check. Linear search can never do fewer, so its lower bound is Ω(1).',
      average: 'Somewhere in the middle: about n/2 checks. Halving n is still a straight line, so the average is Θ(n).',
      worst: 'Not there at all: every box, n checks. It can never do more, so its upper bound is O(n). The worst case is exactly n, so it is also Θ(n).',
    },
    low: 'Ω: never fewer than',
    high: 'O: never more than',
    checks: 'checks',
  },
  hinglish: {
    title: 'Best, average aur worst case',
    find: (t) => `${t} dhoondo`,
    case: { best: 'Best case', average: 'Average case', worst: 'Worst case' },
    say: {
      best: 'Pehle dabbe mein hi hai: 1 check. Linear search isse kam kabhi nahi karta, isliye lower bound Ω(1) hai.',
      average: 'Beech mein kahin: lagbhag n/2 checks. n ka aadha bhi seedhi line hai, isliye average Θ(n) hai.',
      worst: 'Hai hi nahi: har dabba, n checks. Isse zyaada kabhi nahi, isliye upper bound O(n) hai. Worst case exactly n hai, isliye woh Θ(n) bhi hai.',
    },
    low: 'Ω: isse kam kabhi nahi',
    high: 'O: isse zyaada kabhi nahi',
    checks: 'checks',
  },
};

export default function CaseBounds() {
  const { lang } = useStore();
  const L = TEXT[lang];
  const [id, setId] = useState('best');
  const c = CASES.find((x) => x.id === id);
  const at = (steps) => `${((steps - 1) / (N - 1)) * 100}%`;
  return (
    <figure className="widget">
      <p className="widget-title">{L.title}</p>
      <div className="segmented segmented-3" role="group" aria-label={L.title}>
        {CASES.map((x) => (
          <button key={x.id} aria-pressed={id === x.id} onClick={() => setId(x.id)}>
            {L.case[x.id]}
          </button>
        ))}
      </div>
      <p className="widget-note">
        {L.find(c.target)}: <code>{SEATS.join(' ')}</code>
      </p>
      <ol className="array" style={{ '--n': N }} aria-label={L.find(c.target)}>
        {SEATS.map((v, i) => (
          <li key={i} className={`cell${i < c.steps ? ' is-lit' : ''}${v === c.target ? ' is-done' : ''}`}>
            <span className="cell-value">{v}</span>
            <span className="cell-index">{i}</span>
          </li>
        ))}
      </ol>
      <div className="bounds" aria-hidden="true">
        <span className="bounds-line" />
        <span className="bounds-mark bounds-low" style={{ left: at(1) }}>
          {L.low} 1
        </span>
        <span className="bounds-mark bounds-high" style={{ left: at(N) }}>
          {L.high} n = {N}
        </span>
        <motion.span className="bounds-now num" initial={false} animate={{ left: at(c.steps) }} transition={STEP}>
          {c.steps}
        </motion.span>
      </div>
      <p className="widget-say say-block" aria-live="polite">
        <strong>
          {L.case[id]}, {c.steps} {L.checks}.
        </strong>{' '}
        {L.say[id]}
      </p>
    </figure>
  );
}
