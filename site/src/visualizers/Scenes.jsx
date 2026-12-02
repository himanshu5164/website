import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, useMotionValue, useMotionValueEvent } from 'motion/react';
import { useStore } from '../lib/store.jsx';
import NodeBox from '../components/NodeBox.jsx';

// Scroll-driven concept scenes. Scrolling through a scene plays it forward (and back):
// the scroll position IS the explanation's progress. Reduced motion shows the finished picture.
export function useProgress(ref) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] });
  const done = useMotionValue(1);
  return reduce ? done : scrollYProgress;
}

// Maps progress inside [a, b] to 0..1. Called in a fixed order every render, so hook rules hold.
export const seg = (p, a, b) => useTransform(p, [a, b], [0, 1], { clamp: true }); // eslint-disable-line react-hooks/rules-of-hooks

// A boolean that flips when a progress value crosses 0.5 (starts from its current value).
function usePast(mv) {
  const [past, setPast] = useState(() => mv.get() > 0.5);
  useMotionValueEvent(mv, 'change', (v) => setPast(v > 0.5));
  return past;
}

export function Frame({ label, title, children, caption, sceneRef }) {
  return (
    <figure className="widget scene" ref={sceneRef}>
      <p className="widget-title">{title}</p>
      {children}
      {caption && <figcaption className="widget-caption">{caption}</figcaption>}
    </figure>
  );
}

/* ---------- Chapter 1: how big each type's box is ---------- */
const TYPES = [
  { name: 'char', bytes: 1 },
  { name: 'bool', bytes: 1 },
  { name: 'int', bytes: 4 },
  { name: 'double', bytes: 8 },
  { name: 'long long', bytes: 8 },
];
const TYPE_TEXT = {
  en: { title: 'Each type gets a box of a fixed size', cap: '1 byte = 8 bits. More bytes, bigger numbers: int (4 bytes) tops out near 2.1 × 10^9, long long (8 bytes) near 9.2 × 10^18.', bytes: (n) => `${n} byte${n > 1 ? 's' : ''}` },
  hinglish: { title: 'Har type ko fixed size ka dabba milta hai', cap: '1 byte = 8 bits. Zyaada bytes, bade numbers: int (4 bytes) lagbhag 2.1 × 10^9 tak, long long (8 bytes) lagbhag 9.2 × 10^18 tak.', bytes: (n) => `${n} byte` },
};
function TypesBoxes() {
  const { t, lang } = useStore();
  const ref = useRef(null);
  const p = useProgress(ref);
  const L = TYPE_TEXT[lang];
  return (
    <Frame sceneRef={ref} label={t.watchThis} title={L.title} caption={L.cap}>
      <div className="types">
        {TYPES.map((ty, i) => (
          <TypeRow key={ty.name} ty={ty} p={seg(p, i * 0.16, i * 0.16 + 0.3)} bytesLabel={L.bytes(ty.bytes)} />
        ))}
      </div>
    </Frame>
  );
}
function TypeRow({ ty, p, bytesLabel }) {
  const x = useTransform(p, [0, 1], [-24, 0]);
  return (
    <motion.div className="type-row" style={{ opacity: p, x }}>
      <code>{ty.name}</code>
      <span className="bytes">
        {Array.from({ length: ty.bytes }, (_, i) => (
          <ByteSquare key={i} p={p} i={i} n={ty.bytes} />
        ))}
      </span>
      <span className="type-size">{bytesLabel}</span>
    </motion.div>
  );
}
function ByteSquare({ p, i, n }) {
  const scale = useTransform(p, [i / (n + 1), (i + 1) / (n + 1)], [0, 1], { clamp: true });
  return <motion.span className="byte" style={{ scale }} />;
}

/* ---------- Chapter 1: photocopy vs original ---------- */
const CVR_TEXT = {
  en: { title: 'Pass by value vs pass by reference', copy: 'add_bonus_copy(int marks)', refl: 'add_bonus_ref(int& marks)', yours: 'your marks', fn: 'inside the function', copyNote: 'The function got a photocopy. Its change stays on the copy.', refNote: 'The function got the original (&). Its change is yours too.' },
  hinglish: { title: 'Value se bhejna vs reference se bhejna', copy: 'add_bonus_copy(int marks)', refl: 'add_bonus_ref(int& marks)', yours: 'tumhare marks', fn: 'function ke andar', copyNote: 'Function ko photocopy mili. Badlaav copy pe hi rehta hai.', refNote: 'Function ko original mila (&). Badlaav tumhara bhi hai.' },
};
function CopyVsRef() {
  const { t, lang } = useStore();
  const ref = useRef(null);
  const p = useProgress(ref);
  const L = CVR_TEXT[lang];
  const copyMove = seg(p, 0.05, 0.3);
  const copyBump = seg(p, 0.3, 0.45);
  const refLink = seg(p, 0.5, 0.7);
  const refBump = seg(p, 0.7, 0.85);
  const copyX = useTransform(copyMove, [0, 1], [-30, 0]);
  const copyDone = usePast(copyBump);
  const refDone = usePast(refBump);
  return (
    <Frame sceneRef={ref} label={t.watchThis} title={L.title}>
      <div className="cvr">
        <div className="cvr-lane">
          <code className="cvr-sig">{L.copy}</code>
          <div className="cvr-row">
            <Card label={L.yours} value="80" />
            <motion.div style={{ opacity: copyMove, x: copyX }}>
              <Card label={L.fn} value={copyDone ? '85' : '80'} copy bumped={copyDone} />
            </motion.div>
          </div>
          <motion.p className="cvr-note" style={{ opacity: copyBump }}>
            {L.copyNote}
          </motion.p>
        </div>
        <div className="cvr-lane">
          <code className="cvr-sig">{L.refl}</code>
          <div className="cvr-row">
            <Card label={L.yours} value={refDone ? '85' : '80'} bumped={refDone} />
            <motion.div className="cvr-link" style={{ opacity: refLink }}>
              <span className="cvr-arrow" />
              <span>{L.fn}</span>
            </motion.div>
          </div>
          <motion.p className="cvr-note" style={{ opacity: refBump }}>
            {L.refNote}
          </motion.p>
        </div>
      </div>
    </Frame>
  );
}
function Card({ label, value, copy, bumped }) {
  return (
    <div className={`cvr-card${copy ? ' is-copy' : ''}${bumped ? ' is-bumped' : ''}`}>
      <span className="cvr-label">{label}</span>
      <span className="cvr-value num">{value}</span>
    </div>
  );
}

/* ---------- Chapter 2: why a[i] is one step: addresses ---------- */
const VALUES = [42, 7, 19, 88, 3, 56];
const MEM_TEXT = {
  en: { title: 'Why a[i] takes one step', cap: 'Every int box is 4 bytes and the boxes sit side by side, so the computer finds a[i] with one multiply and one add. No searching.', formula: 'address of a[i] = 1000 + 4 × i', jump: 'a[3] → 1000 + 4 × 3 = 1012' },
  hinglish: { title: 'a[i] ek step mein kyun', cap: 'Har int dabba 4 bytes ka hai aur dabbe ek ke baad ek hain, isliye computer a[i] ko ek multiply aur ek add se dhoondh leta hai. Koi searching nahi.', formula: 'a[i] ka address = 1000 + 4 × i', jump: 'a[3] → 1000 + 4 × 3 = 1012' },
};
function ArrayMemory() {
  const { t, lang } = useStore();
  const ref = useRef(null);
  const p = useProgress(ref);
  const L = MEM_TEXT[lang];
  const formula = seg(p, 0.6, 0.75);
  const jump = seg(p, 0.78, 0.9);
  const lit = usePast(jump);
  return (
    <Frame sceneRef={ref} label={t.watchThis} title={L.title} caption={L.cap}>
      <ol className="mem">
        {VALUES.map((v, i) => (
          <MemCell key={i} i={i} v={v} p={seg(p, i * 0.08, i * 0.08 + 0.2)} lit={lit && i === 3} />
        ))}
      </ol>
      <motion.p className="mem-formula" style={{ opacity: formula }}>
        <code>{L.formula}</code>
      </motion.p>
      <motion.p className="mem-formula" style={{ opacity: jump }}>
        <code>{L.jump}</code>
      </motion.p>
    </Frame>
  );
}
function MemCell({ i, v, p, lit }) {
  const y = useTransform(p, [0, 1], [18, 0]);
  return (
    <motion.li className={`mem-cell${lit ? ' is-lit' : ''}`} style={{ opacity: p, y }}>
      <span className="mem-addr num">{1000 + 4 * i}</span>
      <span className="mem-box num">{v}</span>
      <span className="mem-idx">a[{i}]</span>
    </motion.li>
  );
}

/* ---------- Chapter 2: Big-O curves draw themselves ---------- */
const W = 320;
const H = 180;
const CURVES = [
  { id: 'one', label: 'O(1)', f: () => 1, lx: 300, ly: 140 },
  { id: 'log', label: 'O(log n)', f: (n) => Math.log2(n), lx: 300, ly: 112 },
  { id: 'n', label: 'O(n)', f: (n) => n, lx: 300, ly: 24 },
  { id: 'n2', label: 'O(n²)', f: (n) => (n * n) / 4, lx: 112, ly: 24 },
];
const pathFor = (f) =>
  Array.from({ length: 41 }, (_, i) => {
    const y = Math.min(f(1 + i), 40);
    return `${i === 0 ? 'M' : 'L'}${(28 + (i / 40) * (W - 40)).toFixed(1)},${(H - 24 - (y / 40) * (H - 40)).toFixed(1)}`;
  }).join(' ');
const CURVE_TEXT = {
  en: { title: 'How work grows as n grows', cap: 'Same input size, very different amounts of work. Scroll back up and watch them shrink.', x: 'n (input size)', y: 'steps' },
  hinglish: { title: 'n badhne pe kaam kaise badhta hai', cap: 'Same input size, kaam bilkul alag. Upar scroll karke inhe chhota hote dekho.', x: 'n (input size)', y: 'steps' },
};
function BigOCurves() {
  const { t, lang } = useStore();
  const ref = useRef(null);
  const p = useProgress(ref);
  const L = CURVE_TEXT[lang];
  return (
    <Frame sceneRef={ref} label={t.watchThis} title={L.title} caption={L.cap}>
      <svg className="curves" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={CURVES.map((c) => c.label).join(', ')}>
        <line x1="28" y1={H - 24} x2={W - 8} y2={H - 24} className="axis" />
        <line x1="28" y1="10" x2="28" y2={H - 24} className="axis" />
        <text x={W - 8} y={H - 8} textAnchor="end" className="graph-tick">
          {L.x}
        </text>
        <text x="4" y="10" className="graph-tick">
          {L.y}
        </text>
        {CURVES.map((c, i) => (
          <Curve key={c.id} c={c} p={seg(p, i * 0.18, i * 0.18 + 0.3)} />
        ))}
      </svg>
    </Frame>
  );
}
function Curve({ c, p }) {
  return (
    <g className={`curve curve-${c.id}`}>
      <motion.path d={pathFor(c.f)} style={{ pathLength: p }} />
      <motion.text style={{ opacity: p }} x={c.lx} y={c.ly} textAnchor="end">
        {c.label}
      </motion.text>
    </g>
  );
}

/* ---------- Chapter 2: making room = shifting ---------- */
const SHIFT_TEXT = {
  en: { title: 'Inserting 15 at index 1', cap: 'Three boxes had to move so one value could get in. With n boxes, up to n moves: O(n).' },
  hinglish: { title: 'Index 1 pe 15 daalna', cap: 'Ek value ko andar aane ke liye teen dabbe hilne pade. n dabbe hon toh n tak moves: O(n).' },
};
function ShiftScene() {
  const { t, lang } = useStore();
  const ref = useRef(null);
  const p = useProgress(ref);
  const L = SHIFT_TEXT[lang];
  // 40 moves first, then 30, then 20 (from the right end); then 15 drops into the gap.
  const m40 = seg(p, 0.1, 0.3);
  const m30 = seg(p, 0.3, 0.5);
  const m20 = seg(p, 0.5, 0.7);
  const drop = seg(p, 0.75, 0.9);
  const dropY = useTransform(drop, [0, 1], [-46, 0]);
  return (
    <Frame sceneRef={ref} label={t.watchThis} title={L.title} caption={L.cap}>
      <div className="shift">
        <div className="shift-slots" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="shift-slot">
              <span className="mem-idx">{i}</span>
            </span>
          ))}
        </div>
        <ShiftBox value={10} at={0} />
        <ShiftBox value={20} at={1} move={m20} />
        <ShiftBox value={30} at={2} move={m30} />
        <ShiftBox value={40} at={3} move={m40} />
        <motion.span className="shift-box is-new num" style={{ left: 'calc(1 * var(--slot))', opacity: drop, y: dropY }}>
          15
        </motion.span>
      </div>
    </Frame>
  );
}
function ShiftBox({ value, at, move }) {
  const still = useMotionValue(0);
  const x = useTransform(move ?? still, [0, 1], ['0%', '100%']);
  return (
    <motion.span className="shift-box num" style={{ left: `calc(${at} * var(--slot))`, x }}>
      {value}
    </motion.span>
  );
}

/* ---------- Chapter 2: binary search halves the dictionary ---------- */
const HALF_TEXT = {
  en: { title: 'A 1000-page dictionary, halved each look', looks: (n) => `${n} look${n === 1 ? '' : 's'}`, left: (n) => `${n} page${n === 1 ? '' : 's'} left`, cap: 'About 10 looks for 1000 pages, 20 for a million: that is log₂ n.' },
  hinglish: { title: '1000 page ki dictionary, har baar aadhi', looks: (n) => `${n} baar dekha`, left: (n) => `${n} page bache`, cap: '1000 pages ke liye lagbhag 10 baar, das lakh ke liye 20: yahi log₂ n hai.' },
};
const looksAt = (v) => Math.min(10, Math.floor(v * 11));
function HalvingScene() {
  const { t, lang } = useStore();
  const ref = useRef(null);
  const p = useProgress(ref);
  const [k, setK] = useState(() => looksAt(p.get()));
  useMotionValueEvent(p, 'change', (v) => setK(looksAt(v)));
  const pages = Math.max(1, Math.round(1000 / 2 ** k));
  const L = HALF_TEXT[lang];
  return (
    <Frame sceneRef={ref} label={t.watchThis} title={L.title} caption={L.cap}>
      <div className="halving">
        <div className="halving-track">
          <motion.div className="halving-fill" animate={{ scaleX: pages / 1000 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }} />
        </div>
        <p className="halving-count num">
          <strong>{L.looks(k)}</strong> · {L.left(pages)}
        </p>
      </div>
    </Frame>
  );
}

/* ---------- Chapter 3: every character is a number ---------- */
const CHARS = ['A', 'B', 'a', 'b', '0', '7'];
const CODE_TEXT = {
  en: { title: 'Every character is a number', cap: "Small letters sit 32 after their capitals, and digits start at 48. That is why c - 'a' + 'A' and '7' - '0' work.", gap: "'a' - 'A' = 97 - 65 = 32", digit: "'7' - '0' = 55 - 48 = 7" },
  hinglish: { title: 'Har character ek number hai', cap: "Chhote letters apne capital se 32 aage hain, aur digits 48 se shuru hote hain. Isi liye c - 'a' + 'A' aur '7' - '0' chalte hain.", gap: "'a' - 'A' = 97 - 65 = 32", digit: "'7' - '0' = 55 - 48 = 7" },
};
function CharCodes() {
  const { t, lang } = useStore();
  const ref = useRef(null);
  const p = useProgress(ref);
  const L = CODE_TEXT[lang];
  const gap = seg(p, 0.6, 0.75);
  const digit = seg(p, 0.78, 0.9);
  return (
    <Frame sceneRef={ref} label={t.watchThis} title={L.title} caption={L.cap}>
      <ol className="mem">
        {CHARS.map((c, i) => (
          <CodeCell key={i} c={c} p={seg(p, i * 0.08, i * 0.08 + 0.2)} />
        ))}
      </ol>
      <motion.p className="mem-formula" style={{ opacity: gap }}>
        <code>{L.gap}</code>
      </motion.p>
      <motion.p className="mem-formula" style={{ opacity: digit }}>
        <code>{L.digit}</code>
      </motion.p>
    </Frame>
  );
}
function CodeCell({ c, p }) {
  const y = useTransform(p, [0, 1], [10, 0]);
  return (
    <li className="mem-cell">
      <span className="mem-box num">'{c}'</span>
      <motion.span className="mem-idx num" style={{ opacity: p, y }}>
        {c.charCodeAt(0)}
      </motion.span>
    </li>
  );
}

/* ---------- Chapter 4: the call tree of fib(5) repeats work ---------- */
// Leaves are spread left to right; each parent sits midway above its two calls.
function fibTree(n) {
  const nodes = [];
  let leaf = 0;
  const walk = (k, depth, parent) => {
    const node = { k, depth, parent, x: 0 };
    nodes.push(node);
    if (k <= 1) node.x = 20 + 40 * leaf++;
    else node.x = (walk(k - 1, depth + 1, node).x + walk(k - 2, depth + 1, node).x) / 2;
    return node;
  };
  walk(n, 0, null);
  return nodes;
}
const TREE = fibTree(5);
const rowY = (depth) => 18 + depth * 44;
const TREE_TEXT = {
  en: { title: 'The calls made by fib(5)', cap: 'fib(2) is worked out 3 separate times. Bigger n repeats far more, so the calls roughly double with each level.', total: '15 calls for one answer' },
  hinglish: { title: 'fib(5) ki calls', cap: 'fib(2) teen alag baar nikalta hai. Bade n pe aur zyaada repeat hota hai, isliye har level pe calls lagbhag double ho jaati hain.', total: 'Ek answer ke liye 15 calls' },
};
function FibTree() {
  const { t, lang } = useStore();
  const ref = useRef(null);
  const p = useProgress(ref);
  const L = TREE_TEXT[lang];
  const repeat = seg(p, 0.72, 0.86);
  const lit = usePast(repeat);
  return (
    <Frame sceneRef={ref} label={t.watchThis} title={L.title} caption={L.cap}>
      <svg className="fibtree" viewBox="0 0 320 212" role="img" aria-label={L.title}>
        {[...new Set(TREE.map((node) => node.depth))].map((depth) => (
          <line key={depth} className="fib-level" x1="0" x2="320" y1={rowY(depth)} y2={rowY(depth)} />
        ))}
        {TREE.map((node, i) => (
          <FibNode key={i} node={node} p={seg(p, node.depth * 0.13, node.depth * 0.13 + 0.16)} lit={lit && node.k === 2} />
        ))}
      </svg>
      <motion.p className="mem-formula" style={{ opacity: repeat }}>
        <code>{L.total}</code>
      </motion.p>
    </Frame>
  );
}
function FibNode({ node, p, lit }) {
  const y = rowY(node.depth);
  return (
    <motion.g style={{ opacity: p }} className={lit ? 'fibnode is-lit' : 'fibnode'}>
      {node.parent && <line x1={node.parent.x} y1={rowY(node.parent.depth)} x2={node.x} y2={y} />}
      <rect x={node.x - 17} y={y - 13} width="34" height="26" rx="13" />
      <text x={node.x} y={y + 4}>f({node.k})</text>
    </motion.g>
  );
}

/* ---------- Chapter 5: merge sort splits down, then merges back up ---------- */
const MERGE_ROWS = [
  [[38, 27, 43, 3]],
  [[38, 27], [43, 3]],
  [[38], [27], [43], [3]],
  [[27, 38], [3, 43]],
  [[3, 27, 38, 43]],
];
const MERGE_TEXT = {
  en: { title: 'Split down, merge up', steps: ['start', 'split', 'single cards: sorted', 'merge pairs', 'merge: done'], cap: 'Splitting is quick. The real work is merging, and every level of merging touches each number once.' },
  hinglish: { title: 'Neeche todo, upar jodo', steps: ['shuru', 'todo', 'ek ek patta: sorted', 'jodiyan merge', 'merge: ho gaya'], cap: 'Todna aasaan hai. Asli kaam merge hai, aur merge ka har level har number ko ek baar chhuta hai.' },
};
function MergeTree() {
  const { t, lang } = useStore();
  const ref = useRef(null);
  const p = useProgress(ref);
  const L = MERGE_TEXT[lang];
  return (
    <Frame sceneRef={ref} label={t.watchThis} title={L.title} caption={L.cap}>
      <ol className="mergetree">
        {MERGE_ROWS.map((groups, row) => (
          <MergeRow key={row} groups={groups} note={L.steps[row]} p={seg(p, row * 0.18, row * 0.18 + 0.16)} done={row >= 3} />
        ))}
      </ol>
    </Frame>
  );
}
function MergeRow({ groups, note, p, done }) {
  const y = useTransform(p, [0, 1], [14, 0]);
  return (
    <motion.li className={`mergerow${done ? ' is-merged' : ''}`} style={{ opacity: p, y }}>
      <span className="mergegroups">
        {groups.map((g, i) => (
          <span key={i} className="mergegroup">
            {g.map((v) => (
              <span key={v} className="mergecard num">
                {v}
              </span>
            ))}
          </span>
        ))}
      </span>
      <span className="mergenote">{note}</span>
    </motion.li>
  );
}

/* ---------- Chapter 6: reversing a list turns one arrow at a time ---------- */
const REVERSE_TEXT = {
  en: { title: 'Turn one arrow at a time', cap: 'No node moves in memory. Only the next pointers change. When the last arrow turns, 3 is the new head.', head: (v) => `head is ${v}` },
  hinglish: { title: 'Ek baar mein ek arrow palto', cap: 'Memory mein koi node nahi hilta. Sirf next pointers badalte hain. Aakhri arrow palatte hi 3 naya head hai.', head: (v) => `head ${v} hai` },
};
function ReverseList() {
  const { t, lang } = useStore();
  const ref = useRef(null);
  const p = useProgress(ref);
  const L = REVERSE_TEXT[lang];
  const turned = [usePast(seg(p, 0.1, 0.3)), usePast(seg(p, 0.36, 0.56)), usePast(seg(p, 0.62, 0.82))];
  return (
    <Frame sceneRef={ref} label={t.watchThis} title={L.title} caption={L.cap}>
      <ol className="reverse">
        {[1, 2, 3].map((v, i) => {
          const to = turned[i] ? (i === 0 ? 'nullptr' : v - 1) : i === 2 ? 'nullptr' : v + 1;
          return (
            <li key={v} className={turned[i] ? 'is-turned' : undefined}>
              <NodeBox data={v} next={to} lit={turned[i]} />
              <motion.span key={String(to)} className="reverse-arrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <span aria-hidden="true">{turned[i] ? '←' : '→'}</span>
              </motion.span>
            </li>
          );
        })}
      </ol>
      <p className="reverse-head num">{L.head(turned[2] ? 3 : 1)}</p>
    </Frame>
  );
}

export const SCENES = {
  'reverse-list': ReverseList,
  'merge-tree': MergeTree,
  'fib-tree': FibTree,
  'char-codes': CharCodes,
  'types-boxes': TypesBoxes,
  'copy-vs-ref': CopyVsRef,
  'array-memory': ArrayMemory,
  'bigo-curves': BigOCurves,
  shift: ShiftScene,
  halving: HalvingScene,
};
