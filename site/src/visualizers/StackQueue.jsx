import { useState } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'motion/react';
import { useStore } from '../lib/store.jsx';

// The same Add button, but the two structures remove from different ends.
const MAX = 5;
const TEXT = {
  en: {
    title: 'Stack or queue?',
    names: { stack: 'Stack', queue: 'Queue' },
    add: { stack: 'Push', queue: 'Enqueue' },
    remove: { stack: 'Pop', queue: 'Dequeue' },
    start: { stack: 'Add and remove at the right end: the top.', queue: 'Add at the right (back). Remove from the left (front).' },
    added: { stack: (v) => `${v} is pushed on top.`, queue: (v) => `${v} joins at the back.` },
    removed: { stack: (v) => `${v} was on top, so it leaves first: last in, first out.`, queue: (v) => `${v} was at the front, so it leaves first: first in, first out.` },
    full: 'All 5 boxes are full. Try one more to see overflow.',
    over: (v) => `Overflow! ${v} cannot be added: all 5 boxes are full.`,
    under: 'Underflow! There is nothing to remove.',
    count: (n) => `${n} of 5 boxes used`,
    empty: 'empty',
  },
  hinglish: {
    title: 'Stack ya queue?',
    names: { stack: 'Stack', queue: 'Queue' },
    add: { stack: 'Push', queue: 'Enqueue' },
    remove: { stack: 'Pop', queue: 'Dequeue' },
    start: { stack: 'Right end pe jodo aur hatao: yahi top hai.', queue: 'Right (peeche) jodo. Left (aage) se hatao.' },
    added: { stack: (v) => `${v} top pe push hua.`, queue: (v) => `${v} peeche juda.` },
    removed: { stack: (v) => `${v} top pe tha, toh pehle nikla: last in, first out.`, queue: (v) => `${v} aage tha, toh pehle nikla: first in, first out.` },
    full: 'Paanch dabbe bhar gaye. Overflow dekhne ke liye ek aur jodo.',
    over: (v) => `Overflow! ${v} nahi jud sakta: paancho dabbe full hain.`,
    under: 'Underflow! Hatane ko kuch nahi.',
    count: (n) => `5 mein se ${n} dabbe bhare`,
    empty: 'khali',
  },
};

export default function StackQueue() {
  const { t, lang } = useStore();
  const L = TEXT[lang];
  const [mode, setMode] = useState('stack');
  const [items, setItems] = useState([1, 2, 3]);
  const [next, setNext] = useState(4);
  const [said, setSaid] = useState(null); // ['added' | 'removed', value]
  const [alarm, setAlarm] = useState(null); // { kind: 'over' | 'under', id }
  const shake = useAnimationControls();

  const reset = (to = mode) => {
    setMode(to);
    setItems([1, 2, 3]);
    setNext(4);
    setSaid(null);
    setAlarm(null);
  };
  const ring = (kind) => {
    setAlarm({ kind, id: (alarm?.id ?? 0) + 1 });
    shake.start({ x: [0, -10, 10, -6, 6, 0], transition: { duration: 0.5 } });
  };
  const add = () => {
    if (items.length >= MAX) return ring('over');
    setAlarm(null);
    setItems([...items, next]);
    setNext(next + 1);
    setSaid(['added', next]);
  };
  const remove = () => {
    if (items.length === 0) return ring('under');
    setAlarm(null);
    const out = mode === 'stack' ? items.at(-1) : items[0];
    setItems(mode === 'stack' ? items.slice(0, -1) : items.slice(1));
    setSaid(['removed', out]);
  };

  return (
    <figure className="widget">
      <p className="widget-title">{L.title}</p>
      <div className="segmented" role="group" aria-label={L.title}>
        {['stack', 'queue'].map((m) => (
          <button key={m} aria-pressed={mode === m} onClick={() => reset(m)}>
            {L.names[m]}
          </button>
        ))}
      </div>
      <motion.div animate={shake} className={`chips-frame${alarm ? ' is-alarm' : ''}`}>
      <ol className="chips" aria-label={`${L.names[mode]}: ${items.join(', ') || L.empty}`}>
        {items.length === 0 && <li className="linked-null">{L.empty}</li>}
        <AnimatePresence initial={false} mode="popLayout">
          {items.map((v) => (
            <motion.li key={v} layout className="chip num" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.4 }}>
              {v}
            </motion.li>
          ))}
        </AnimatePresence>
        {alarm?.kind === 'over' && (
          // the rejected value drops in, hits the full structure and bounces away
          <motion.li key={`over-${alarm.id}`} className="chip num is-rejected" aria-hidden="true" initial={{ opacity: 0, y: -40 }} animate={{ opacity: [0, 1, 1, 0], y: [-40, 0, -6, -44], rotate: [0, 0, 8, 24] }} transition={{ duration: 1.1 }}>
            {next}
          </motion.li>
        )}
      </ol>
      <p className="chips-count">{L.count(items.length)}</p>
      </motion.div>
      {alarm && (
        <p key={alarm.id} className="alarm-word">
          {alarm.kind === 'over' ? 'OVERFLOW' : 'UNDERFLOW'}
        </p>
      )}
      <div className="linked-actions">
        <button className="btn btn-ink" onClick={add} >
          {L.add[mode]}
        </button>
        <button className="btn btn-quiet" onClick={remove}>
          {L.remove[mode]}
        </button>
        <button className="btn btn-quiet" onClick={() => reset()}>
          {t.restart}
        </button>
      </div>
      <p className="widget-say" aria-live="polite">
        {alarm ? (alarm.kind === 'over' ? L.over(next) : L.under) : items.length >= MAX ? L.full : said ? L[said[0]][mode](said[1]) : L.start[mode]}
      </p>
    </figure>
  );
}
