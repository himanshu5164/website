import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import Player from './Player.jsx';
import NumbersForm from './NumbersForm.jsx';
import { useStore } from '../lib/store.jsx';
import { sortFrames } from '../lib/stories.js';
import { STORY_CODE } from '../lib/storyCode.js';

const VALUES = [38, 27, 43, 3, 9, 82, 16];
const DIGITS = [170, 45, 75, 90, 2, 802, 24];
const NAMES = { bubble: 'Bubble sort', selection: 'Selection sort', insertion: 'Insertion sort', merge: 'Merge sort', quick: 'Quick sort', shell: 'Shell sort', heap: 'Heap sort', radix: 'Radix sort' };
const COMPARES = ['compare', 'smallest', 'vsPivot'];
const MOVES = ['swap', 'slide', 'toFront', 'smaller', 'pivotHome', 'sink', 'rootToEnd'];
const PLACE = { en: { 1: 'ones', 10: 'tens', 100: 'hundreds' }, hinglish: { 1: 'ikai', 10: 'dahai', 100: 'sau' } };

const TEXT = {
  en: {
    legend: 'Yellow: being checked. Red: pivot or smallest so far. Green: in its final place.',
    temp: 'Merged so far',
    vars: { compares: 'Comparisons', swaps: 'Swaps', checking: 'Checking', taken: 'Values taken', digit: 'Digit', gap: 'Gap', done: 'In place' },
    idea: {
      bubble: 'Compare two neighbours. If the left one is bigger, swap them.',
      selection: 'Find the smallest value left, then move it to the front.',
      insertion: 'Take one value and slide it left until it fits.',
      merge: 'Cut into halves, sort each half, then join them in order.',
      quick: 'Pick a pivot. Smaller values go to its left, bigger to its right.',
      shell: 'Compare values far apart first, then closer and closer.',
      heap: 'Make a heap, then move the biggest value to the end again and again.',
      radix: 'Group by the last digit, then the next digit, then the next.',
    },
    start: () => 'Press Play, or step with the arrows.',
    compare: (a, b) => `Compare ${a} and ${b}.`,
    swap: (a, b) => `Swap them: ${a} and ${b} change places.`,
    biggest: (v) => `${v} is now in its final place.`,
    smallest: (low, v) => `Smallest so far is ${low}. Is ${v} smaller?`,
    toFront: (v) => `Move the smallest, ${v}, to the front.`,
    placed: (v) => `${v} is in its final place.`,
    pick: (v) => `Pick up ${v}.`,
    slide: (v, big) => `${big} is bigger than ${v}: ${v} slides left.`,
    sortedUpTo: (n) => `The first ${n} values are in order.`,
    split: (l, r) => `Split into [${l}] and [${r}].`,
    take: (v) => `${v} is the smaller front value: take it.`,
    merged: (out) => `Write the merged part back: ${out}.`,
    pivot: (v) => `The pivot is ${v}, the last value of this part.`,
    vsPivot: (v, p) => `Is ${v} smaller than the pivot ${p}?`,
    smaller: (v) => `Yes: ${v} moves to the left side.`,
    pivotHome: (p) => `Put the pivot ${p} between the two sides.`,
    gap: (g) => `Gap is ${g}: compare values ${g} places apart.`,
    build: () => 'First turn the array into a heap: each parent bigger than its children.',
    sink: (v, c) => `${v} is smaller than its child ${c}: swap, so ${v} sinks.`,
    heapReady: (v) => `The biggest value, ${v}, is at the front.`,
    rootToEnd: (v) => `Swap the biggest, ${v}, to the end.`,
    digit: (p) => `Look only at the ${PLACE.en[p]} digit.`,
    bucket: (v, d) => `${v} goes into bucket ${d}.`,
    collect: () => 'Empty the buckets from 0 to 9.',
    sorted: () => 'Sorted.',
  },
  hinglish: {
    legend: 'Peela: abhi check ho raha. Laal: pivot ya sabse chhota. Hara: apni sahi jagah pe.',
    temp: 'Ab tak merge',
    vars: { compares: 'Comparisons', swaps: 'Swaps', checking: 'Check ho raha', taken: 'Li hui values', digit: 'Digit', gap: 'Gap', done: 'Jagah pe' },
    idea: {
      bubble: 'Do padosi compare karo. Left wala bada ho toh swap karo.',
      selection: 'Bachi values mein sabse chhoti dhoondho, aur aage le aao.',
      insertion: 'Ek value uthao aur sahi jagah tak left khiskao.',
      merge: 'Aadha karo, har aadha sort karo, phir order mein jodo.',
      quick: 'Pivot chuno. Chhoti values left, badi values right.',
      shell: 'Pehle door door ki values compare karo, phir paas paas ki.',
      heap: 'Heap banao, phir sabse badi value baar baar end mein bhejo.',
      radix: 'Aakhri digit se group karo, phir agle digit se, phir agle se.',
    },
    start: () => 'Play dabao, ya arrows se step karo.',
    compare: (a, b) => `${a} aur ${b} compare karo.`,
    swap: (a, b) => `Swap: ${a} aur ${b} jagah badalte hain.`,
    biggest: (v) => `${v} ab apni sahi jagah pe hai.`,
    smallest: (low, v) => `Ab tak sabse chhota ${low}. Kya ${v} chhota hai?`,
    toFront: (v) => `Sabse chhota, ${v}, aage lao.`,
    placed: (v) => `${v} apni sahi jagah pe hai.`,
    pick: (v) => `${v} uthao.`,
    slide: (v, big) => `${big}, ${v} se bada hai: ${v} left khiskega.`,
    sortedUpTo: (n) => `Pehli ${n} values order mein hain.`,
    split: (l, r) => `[${l}] aur [${r}] mein baanto.`,
    take: (v) => `${v} chhoti front value hai: ise lo.`,
    merged: (out) => `Merge wala hissa wapas likho: ${out}.`,
    pivot: (v) => `Pivot ${v} hai, is hisse ki aakhri value.`,
    vsPivot: (v, p) => `Kya ${v} pivot ${p} se chhota hai?`,
    smaller: (v) => `Haan: ${v} left side jaata hai.`,
    pivotHome: (p) => `Pivot ${p} ko dono sides ke beech rakho.`,
    gap: (g) => `Gap ${g}: ${g} jagah door wali values compare karo.`,
    build: () => 'Pehle array ko heap banao: har parent apne bachchon se bada.',
    sink: (v, c) => `${v} apne bachche ${c} se chhota: swap, ${v} neeche jaata hai.`,
    heapReady: (v) => `Sabse badi value, ${v}, aage hai.`,
    rootToEnd: (v) => `Sabse badi, ${v}, ko end mein swap karo.`,
    digit: (p) => `Sirf ${PLACE.hinglish[p]} wala digit dekho.`,
    bucket: (v, d) => `${v} bucket ${d} mein jaata hai.`,
    collect: () => 'Buckets ko 0 se 9 tak khali karo.',
    sorted: () => 'Sort ho gaya.',
  },
};

export default function SortSteps({ kind }) {
  const { lang } = useStore();
  const L = TEXT[lang];
  const start = kind === 'radix' ? DIGITS : VALUES;
  const [values, setValues] = useState(start);
  const frames = useMemo(() => sortFrames(kind, values), [kind, values]);
  const top = Math.max(1, ...values);

  // the live values beside the animation
  const panel = (f, now) => {
    const seen = frames.slice(0, now + 1);
    const count = (keys) => seen.filter((x) => keys.includes(x.say[0])).length;
    const latest = (key) => seen.findLast((x) => x.say[0] === key)?.say[1];
    const checking = [L.vars.checking, f.hot.map((i) => f.a[i]).join(', ')];
    if (kind === 'radix') return [[L.vars.digit, PLACE[lang][latest('digit')] ?? ''], checking];
    if (kind === 'merge') return [[L.vars.taken, count(['take'])], checking];
    const rows = [[L.vars.swaps, count(MOVES)], checking, [L.vars.done, f.done.length]];
    if (kind !== 'insertion' && kind !== 'heap') rows.unshift([L.vars.compares, count(COMPARES)]);
    if (kind === 'shell') rows.unshift([L.vars.gap, latest('gap') ?? '']);
    return rows;
  };

  return (
    <figure className="widget">
      <p className="widget-title">{NAMES[kind]}</p>
      <p className="widget-note">{L.idea[kind]}</p>
      <NumbersForm start={start} max={8} onRun={setValues} />
      <Player key={values.join()} frames={frames} say={(f) => L[f.say[0]](...f.say.slice(1))} code={STORY_CODE[kind]} panel={panel} state={(f) => f.a.join(' ')}>
        {(f) => (
          <>
            <ol className="bars is-story" style={{ '--n': f.a.length }} aria-label={f.a.join(', ')}>
              {f.a.map((v, i) => {
                const state = f.done.includes(i) ? 'is-done' : f.hot.includes(i) ? 'is-lit' : f.pivot === i ? 'is-pivot' : f.part && (i < f.part[0] || i > f.part[1]) ? 'is-out' : '';
                return (
                  <motion.li key={v} layout transition={{ duration: 0.5 }} className={state}>
                    <span className="bar" style={{ height: `${10 + (v / top) * 90}px` }} />
                    <span className="bar-value num">{v}</span>
                    <span className="bar-index num">{f.pivot === i ? (kind === 'selection' ? 'min' : 'pivot') : i}</span>
                  </motion.li>
                );
              })}
            </ol>
            {f.temp && (
              <p className="widget-note">
                {L.temp}: <span className="num">{f.temp.join(' ')}</span>
              </p>
            )}
            {f.buckets && (
              <ol className="digit-buckets">
                {f.buckets.map((bucket, d) => (
                  <li key={d}>
                    <b>{d}</b>
                    {bucket.map((v) => (
                      <span key={v} className="num">
                        {v}
                      </span>
                    ))}
                  </li>
                ))}
              </ol>
            )}
          </>
        )}
      </Player>
      <p className="widget-caption">{L.legend}</p>
    </figure>
  );
}
