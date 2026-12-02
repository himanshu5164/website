import { useState } from 'react';
import { useStore } from '../lib/store.jsx';
import TreeDrawing from '../components/TreeDrawing.jsx';
import { binaryShape, heapTree, paint } from '../lib/tree.js';

// A max-heap shown twice: as the array it really is, and as the tree you imagine.
const START = [50, 30, 40, 10, 20];
const MAX = 7;
const TEXT = {
  en: {
    title: 'A heap is an array that acts like a tree',
    label: 'New value (0 to 99)',
    add: 'Insert',
    remove: 'Remove top',
    start: 'The biggest value is always in box 0.',
    added: (v, swaps) => `${v} was added at the end and climbed with ${swaps} swap${swaps === 1 ? '' : 's'}.`,
    removed: (v, swaps) => `${v} left the top. The last value moved up and sank with ${swaps} swap${swaps === 1 ? '' : 's'}.`,
  },
  hinglish: {
    title: 'Heap woh array hai jo tree jaisa chalta hai',
    label: 'Nayi value (0 se 99)',
    add: 'Daalo',
    remove: 'Top hatao',
    start: 'Sabse badi value hamesha dabbe 0 mein hai.',
    added: (v, swaps) => `${v} end mein juda aur ${swaps} swaps karke upar chadha.`,
    removed: (v, swaps) => `${v} top se gaya. Aakhri value upar aayi aur ${swaps} swaps karke neeche gayi.`,
  },
};

export function push(heap, value) {
  const a = [...heap, value];
  let i = a.length - 1;
  let swaps = 0;
  while (i > 0 && a[(i - 1) >> 1] < a[i]) {
    const p = (i - 1) >> 1;
    [a[i], a[p]] = [a[p], a[i]];
    i = p;
    swaps++;
  }
  return { heap: a, swaps };
}

export function pop(heap) {
  const a = [...heap];
  const last = a.pop();
  if (!a.length) return { heap: a, swaps: 0 };
  a[0] = last;
  let i = 0;
  let swaps = 0;
  while (2 * i + 1 < a.length) {
    let c = 2 * i + 1;
    if (c + 1 < a.length && a[c + 1] > a[c]) c++;
    if (a[i] >= a[c]) break;
    [a[i], a[c]] = [a[c], a[i]];
    i = c;
    swaps++;
  }
  return { heap: a, swaps };
}

export default function HeapWidget() {
  const { t, lang } = useStore();
  const L = TEXT[lang];
  const [heap, setHeap] = useState(START);
  const [text, setText] = useState('60');
  const [say, setSay] = useState(null);
  const valid = /^\d{1,2}$/.test(text);

  return (
    <figure className="widget">
      <p className="widget-title">{L.title}</p>
      <ol className="chips">
        {heap.map((v, i) => (
          <li key={i} className={`chip num${i === 0 ? ' is-lit' : ''}`}>
            {v}
          </li>
        ))}
      </ol>
      {heap.length > 0 && (
        <div className="lab-canvas">
          <TreeDrawing {...paint(binaryShape(heapTree(heap)), (n) => (n.id === 'n' ? 'is-now' : ''))} label={L.title} />
        </div>
      )}
      <label className="linked-value">
        {L.label}
        <input type="number" inputMode="numeric" value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <div className="linked-actions">
        <button
          className="btn btn-ink"
          disabled={!valid || heap.length >= MAX}
          onClick={() => {
            const r = push(heap, Number(text));
            setHeap(r.heap);
            setSay(L.added(Number(text), r.swaps));
          }}
        >
          {L.add}
        </button>
        <button
          className="btn btn-quiet"
          disabled={!heap.length}
          onClick={() => {
            const r = pop(heap);
            setSay(L.removed(heap[0], r.swaps));
            setHeap(r.heap);
          }}
        >
          {L.remove}
        </button>
        <button
          className="btn btn-quiet"
          onClick={() => {
            setHeap(START);
            setSay(null);
          }}
        >
          {t.restart}
        </button>
      </div>
      <p className="widget-say" aria-live="polite">
        {say ?? L.start}
      </p>
    </figure>
  );
}
