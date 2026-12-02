import { useState } from 'react';
import { useStore } from '../lib/store.jsx';

// Type a number: it goes to box key % 7; numbers sharing a box form a chain.
const SIZE = 7;
const START = [12, 25, 40];
const TEXT = {
  en: {
    title: 'Drop keys into buckets',
    label: 'Key (0 to 999)',
    add: 'Insert',
    find: 'Search',
    start: 'Each key goes to box key % 7.',
    added: (k, b, others) => `${k} % 7 = ${b}. ${others ? `Box ${b} already had a key: a collision, so ${k} joins its chain.` : `Box ${b} was empty.`}`,
    found: (k, b, checks) => `${k} % 7 = ${b}. Found in box ${b} after ${checks} check${checks === 1 ? '' : 's'}.`,
    missing: (k, b) => `${k} % 7 = ${b}. It is not in box ${b}, so it is not stored anywhere.`,
    empty: 'empty',
  },
  hinglish: {
    title: 'Keys ko buckets mein daalo',
    label: 'Key (0 se 999)',
    add: 'Daalo',
    find: 'Dhoondho',
    start: 'Har key dabba key % 7 mein jaati hai.',
    added: (k, b, others) => `${k} % 7 = ${b}. ${others ? `Dabba ${b} mein pehle se key thi: collision, toh ${k} uski chain mein juda.` : `Dabba ${b} khali tha.`}`,
    found: (k, b, checks) => `${k} % 7 = ${b}. Dabbe ${b} mein ${checks} check mein mila.`,
    missing: (k, b) => `${k} % 7 = ${b}. Dabbe ${b} mein nahi hai, matlab kahin nahi hai.`,
    empty: 'khali',
  },
};

export default function HashBuckets() {
  const { t, lang } = useStore();
  const L = TEXT[lang];
  const [keys, setKeys] = useState(START);
  const [text, setText] = useState('19');
  const [done, setDone] = useState(null); // { say, box }

  const key = Number(text);
  const valid = /^\d{1,3}$/.test(text);
  const box = key % SIZE;
  const chain = keys.filter((k) => k % SIZE === box);

  const insert = () => {
    if (!keys.includes(key)) setKeys([...keys, key]);
    setDone({ box, say: L.added(key, box, chain.some((k) => k !== key)) });
  };
  const search = () => {
    const at = chain.indexOf(key);
    setDone({ box, say: at < 0 ? L.missing(key, box) : L.found(key, box, at + 1) });
  };

  return (
    <figure className="widget">
      <p className="widget-title">{L.title}</p>
      <ol className="buckets">
        {Array.from({ length: SIZE }, (_, b) => {
          const here = keys.filter((k) => k % SIZE === b);
          return (
            <li key={b} className={done?.box === b ? 'is-lit' : undefined}>
              <span className="bucket-no num">{b}</span>
              <span className="bucket-keys num">{here.length ? here.join(' → ') : <small>{L.empty}</small>}</span>
            </li>
          );
        })}
      </ol>
      <label className="linked-value">
        {L.label}
        <input type="number" inputMode="numeric" value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <div className="linked-actions">
        <button className="btn btn-ink" onClick={insert} disabled={!valid || keys.length >= 14}>
          {L.add}
        </button>
        <button className="btn btn-quiet" onClick={search} disabled={!valid}>
          {L.find}
        </button>
        <button
          className="btn btn-quiet"
          onClick={() => {
            setKeys(START);
            setDone(null);
          }}
        >
          {t.restart}
        </button>
      </div>
      <p className="widget-say" aria-live="polite">
        {done ? done.say : L.start}
      </p>
    </figure>
  );
}
