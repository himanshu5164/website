import { useState } from 'react';
import { useStore } from '../lib/store.jsx';

// A searchable list: type what you need, see which STL tool does it.
// [tool, cost, need in English, need in Hinglish]
const TOOLS = [
  ['vector', 'O(1) at end', 'list that grows, read by position', 'badhne wali list, position se padho'],
  ['pair', 'O(1)', 'keep two values together', 'do values saath rakho'],
  ['sort', 'O(n log n)', 'put values in order', 'values order mein lagao'],
  ['reverse', 'O(n)', 'turn a list around', 'list ulti karo'],
  ['accumulate', 'O(n)', 'add up values, sum', 'values jodo, sum'],
  ['count', 'O(n)', 'count how many times a value appears', 'value kitni baar aayi gino'],
  ['max_element', 'O(n)', 'find the biggest value', 'sabse badi value dhoondho'],
  ['binary_search', 'O(log n)', 'check a sorted list for a value', 'sorted list mein value check karo'],
  ['lower_bound', 'O(log n)', 'first value not smaller than x', 'pehli value jo x se chhoti nahi'],
  ['next_permutation', 'O(n)', 'next arrangement of letters', 'letters ki agli arrangement'],
  ['set', 'O(log n)', 'unique values kept sorted', 'unique values sorted'],
  ['map', 'O(log n)', 'look up by key, keys sorted', 'key se dhoondho, keys sorted'],
  ['unordered_set', 'O(1) average', 'have I seen this before', 'pehle dekha hai kya'],
  ['unordered_map', 'O(1) average', 'count or look up by name fast', 'naam se tez ginti ya khoj'],
  ['stack', 'O(1)', 'newest first, undo, back', 'naya pehle, undo, back'],
  ['queue', 'O(1)', 'oldest first, waiting line', 'purana pehle, line'],
  ['deque', 'O(1)', 'add and remove at both ends', 'dono ends pe jodo aur hatao'],
  ['priority_queue', 'O(log n)', 'biggest or most urgent first', 'sabse bada ya urgent pehle'],
];
const TEXT = {
  en: { title: 'Find the right STL tool', label: 'What do you need?', none: 'Nothing matches. Try a shorter word, such as sort, unique or first.', count: (n) => `${n} tools` },
  hinglish: { title: 'Sahi STL tool dhoondho', label: 'Kya chahiye?', none: 'Kuch match nahi hua. Chhota word try karo, jaise sort, unique ya pehle.', count: (n) => `${n} tools` },
};

export function findTools(query, lang) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return TOOLS.filter(([tool, , en, hi]) => words.every((w) => `${tool} ${lang === 'hinglish' ? hi : en}`.toLowerCase().includes(w)));
}

export default function StlFinder() {
  const { lang } = useStore();
  const L = TEXT[lang];
  const [query, setQuery] = useState('');
  const found = findTools(query, lang);

  return (
    <figure className="widget">
      <p className="widget-title">{L.title}</p>
      <label className="stl-search">
        {L.label}
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      <p className="widget-note" aria-live="polite">
        {found.length ? L.count(found.length) : L.none}
      </p>
      <ul className="stl-list">
        {found.map(([tool, cost, en, hi]) => (
          <li key={tool}>
            <code>{tool}</code>
            <span>{lang === 'hinglish' ? hi : en}</span>
            <span className="num">{cost}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
