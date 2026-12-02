import { useState } from 'react';
import { useStore } from '../lib/store.jsx';

// Fill the fewest-coins table one box at a time; each box reuses earlier boxes.
const COINS = [1, 3, 4];
const TOP = 10;
const TEXT = {
  en: {
    title: 'Fill a DP table: coins 1, 3 and 4',
    next: 'Fill next box',
    start: 'best[0] = 0: no coins are needed for nothing. Fill the other boxes in order.',
    filled: (a, tries, best) => `Amount ${a}: ${tries}. The smallest is ${best}.`,
    from: (c, k) => `coin ${c} gives best[${k}] + 1`,
    done: 'The table is full. Every box was worked out once.',
  },
  hinglish: {
    title: 'DP table bharo: coins 1, 3 aur 4',
    next: 'Agla dabba bharo',
    start: 'best[0] = 0: zero amount ko koi coin nahi. Baaki dabbe order mein bharo.',
    filled: (a, tries, best) => `Amount ${a}: ${tries}. Sabse chhota ${best} hai.`,
    from: (c, k) => `coin ${c} se best[${k}] + 1`,
    done: 'Table bhar gayi. Har dabba ek hi baar bana.',
  },
};

export function coinTable(coins, top) {
  const best = [0];
  for (let a = 1; a <= top; a++) best[a] = Math.min(...coins.filter((c) => c <= a).map((c) => best[a - c] + 1));
  return best;
}

export default function DpTable() {
  const { t, lang } = useStore();
  const L = TEXT[lang];
  const [at, setAt] = useState(0); // last box filled
  const best = coinTable(COINS, TOP);
  const used = COINS.filter((c) => c <= at);
  const tries = used.map((c) => `${L.from(c, at - c)} = ${best[at - c] + 1}`).join('; ');

  return (
    <figure className="widget">
      <p className="widget-title">{L.title}</p>
      <ol className="chips">
        {best.map((v, a) => (
          <li key={a} className="dpbox">
            <span className={`chip num${a === at ? ' is-lit' : ''}`}>{a <= at ? v : ''}</span>
            <span className="dpbox-index num">{a}</span>
          </li>
        ))}
      </ol>
      <div className="linked-actions">
        <button className="btn btn-ink" onClick={() => setAt(at + 1)} disabled={at === TOP}>
          {L.next}
        </button>
        <button className="btn btn-quiet" onClick={() => setAt(0)}>
          {t.restart}
        </button>
      </div>
      <p className="widget-say" aria-live="polite">
        {at === 0 ? L.start : L.filled(at, tries, best[at])}
      </p>
      {at === TOP && <p className="widget-note">{L.done}</p>}
    </figure>
  );
}
