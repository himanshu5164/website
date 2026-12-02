import { useState } from 'react';
import { useStore } from '../lib/store.jsx';
import TreeDrawing from '../components/TreeDrawing.jsx';
import { binaryShape, paint } from '../lib/tree.js';

// Insert and search in a binary search tree; the path taken lights up.
const START = [50, 30, 70, 20, 40];
const MAX_DEPTH = 3;
const TEXT = {
  en: {
    title: 'Grow a binary search tree',
    label: 'Value (0 to 99)',
    add: 'Insert',
    find: 'Search',
    start: 'Smaller values go left, bigger ones go right.',
    added: (v, path) => `${v} went ${path || 'to the root'}.`,
    there: (v) => `${v} is already in the tree.`,
    deep: 'That would make the tree deeper than this picture allows. Try another value.',
    found: (v, n) => `Found ${v} after ${n} comparison${n === 1 ? '' : 's'}.`,
    missing: (v, n) => `${v} is not here. Only ${n} node${n === 1 ? '' : 's'} had to be checked.`,
    sides: { left: 'left', right: 'right' },
  },
  hinglish: {
    title: 'Binary search tree ugao',
    label: 'Value (0 se 99)',
    add: 'Daalo',
    find: 'Dhoondho',
    start: 'Chhoti values left, badi right jaati hain.',
    added: (v, path) => `${v} ${path || 'root pe'} gaya.`,
    there: (v) => `${v} pehle se tree mein hai.`,
    deep: 'Isse tree is picture se gehra ho jaayega. Koi aur value try karo.',
    found: (v, n) => `${v} ${n} comparisons mein mila.`,
    missing: (v, n) => `${v} yahan nahi hai. Sirf ${n} nodes check karne pade.`,
    sides: { left: 'left', right: 'right' },
  },
};

const insert = (node, v) => {
  if (!node) return { v };
  if (v === node.v) return node;
  const side = v < node.v ? 'left' : 'right';
  return { ...node, [side]: insert(node[side], v) };
};
// Values visited on the way to v, and the turns taken.
const walk = (node, v) => {
  const path = [];
  const turns = [];
  while (node) {
    path.push(node.v);
    if (node.v === v) return { path, turns, found: true };
    const side = v < node.v ? 'left' : 'right';
    turns.push(side);
    node = node[side];
  }
  return { path, turns, found: false };
};
const build = (values) => values.reduce(insert, null);

// the path taken is yellow, with its edges thick
const lit = (shape, path) => {
  const painted = paint(shape, (n) => (path.includes(Number(n.text)) ? 'is-now' : ''));
  return { ...painted, edges: painted.edges.map((e) => ({ ...e, on: Boolean(e.from.state && e.to.state) })) };
};
const asArrays = (node) => node && [node.v, asArrays(node.left), asArrays(node.right)];

export default function BstWidget() {
  const { t, lang } = useStore();
  const L = TEXT[lang];
  const [root, setRoot] = useState(() => build(START));
  const [text, setText] = useState('60');
  const [done, setDone] = useState(null); // { say, path }

  const value = Number(text);
  const valid = /^\d{1,2}$/.test(text);

  const add = () => {
    const { path, turns, found } = walk(root, value);
    if (found) return setDone({ say: L.there(value), path });
    if (turns.length > MAX_DEPTH) return setDone({ say: L.deep, path });
    setRoot(insert(root, value));
    setDone({ say: L.added(value, turns.map((s) => L.sides[s]).join(', ')), path: [...path, value] });
  };
  const search = () => {
    const { path, found } = walk(root, value);
    setDone({ say: (found ? L.found : L.missing)(value, path.length), path });
  };

  return (
    <figure className="widget">
      <p className="widget-title">{L.title}</p>
      <div className="lab-canvas">
        <TreeDrawing {...lit(binaryShape(asArrays(root)), done?.path ?? [])} label={L.title} />
      </div>
      <label className="linked-value">
        {L.label}
        <input type="number" inputMode="numeric" value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <div className="linked-actions">
        <button className="btn btn-ink" onClick={add} disabled={!valid}>
          {L.add}
        </button>
        <button className="btn btn-quiet" onClick={search} disabled={!valid}>
          {L.find}
        </button>
        <button
          className="btn btn-quiet"
          onClick={() => {
            setRoot(build(START));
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
