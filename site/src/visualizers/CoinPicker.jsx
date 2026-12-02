import { useState } from 'react';
import { useStore } from '../lib/store.jsx';

// Greedy against the true best answer: they agree for rupee coins, not for every coin set.
const SETS = { rupee: [500, 100, 50, 20, 10, 5, 2, 1], odd: [4, 3, 1] };
const TEXT = {
  en: {
    title: 'Greedy coin picker',
    names: { rupee: 'Rupee coins', odd: 'Coins 4, 3, 1' },
    label: 'Amount (1 to 999)',
    greedy: 'Greedy picks',
    best: 'Fewest possible',
    same: 'Greedy found a best answer.',
    worse: (g, b) => `Greedy used ${g} coins, but ${b} are enough. This is a counterexample.`,
    bad: 'Type a whole number from 1 to 999.',
  },
  hinglish: {
    title: 'Greedy coin picker',
    names: { rupee: 'Rupee coins', odd: 'Coins 4, 3, 1' },
    label: 'Amount (1 se 999)',
    greedy: 'Greedy ne chune',
    best: 'Sabse kam possible',
    same: 'Greedy ne best answer nikala.',
    worse: (g, b) => `Greedy ne ${g} coins liye, par ${b} kaafi hain. Yeh counterexample hai.`,
    bad: '1 se 999 tak poora number likho.',
  },
};

export function greedyCoins(amount, coins) {
  const picked = [];
  for (const c of coins) {
    while (amount >= c) {
      picked.push(c);
      amount -= c;
    }
  }
  return picked;
}

export function fewestCoins(amount, coins) {
  const best = [[]];
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (c <= a && best[a - c] && (!best[a] || best[a - c].length + 1 < best[a].length)) best[a] = [c, ...best[a - c]];
    }
  }
  return best[amount];
}

export default function CoinPicker() {
  const { lang } = useStore();
  const L = TEXT[lang];
  const [set, setSet] = useState('rupee');
  const [text, setText] = useState('786');
  const amount = Number(text);
  const valid = /^\d{1,3}$/.test(text) && amount > 0;
  const greedy = valid ? greedyCoins(amount, SETS[set]) : [];
  const best = valid ? fewestCoins(amount, SETS[set]) : [];
  const show = (list) => (list.length > 24 ? `${list.slice(0, 24).join(' + ')} + …` : list.join(' + '));

  return (
    <figure className="widget">
      <p className="widget-title">{L.title}</p>
      <div className="segmented" role="group" aria-label={L.title}>
        {Object.keys(SETS).map((k) => (
          <button
            key={k}
            aria-pressed={set === k}
            onClick={() => {
              setSet(k);
              if (k === 'odd') setText('6');
            }}
          >
            {L.names[k]}
          </button>
        ))}
      </div>
      <label className="linked-value">
        {L.label}
        <input type="number" inputMode="numeric" value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      {valid && (
        <dl className="coins num">
          <dt>
            {L.greedy} ({greedy.length})
          </dt>
          <dd>{show(greedy)}</dd>
          <dt>
            {L.best} ({best.length})
          </dt>
          <dd>{show(best)}</dd>
        </dl>
      )}
      <p className="widget-say" aria-live="polite">
        {!valid ? L.bad : greedy.length === best.length ? L.same : L.worse(greedy.length, best.length)}
      </p>
    </figure>
  );
}
