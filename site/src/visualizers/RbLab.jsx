import { useMemo, useState } from 'react';
import Player from './Player.jsx';
import NumbersForm from './NumbersForm.jsx';
import TreeDrawing from '../components/TreeDrawing.jsx';
import { useStore } from '../lib/store.jsx';
import { binaryShape, paint } from '../lib/tree.js';
import { rbFrames, RB_PRESETS, RB_CODE } from '../lib/balanced.js';
import { rbDeleteFrames, RB_DELETE_CODE } from '../lib/deletes.js';

const START = [10, 20, 30, 15, 25, 5, 1, 40];
const REMOVE = [1, 30, 20, 25];

const TEXT = {
  en: {
    title: 'Red-black tree',
    modes: { insert: 'Insert', delete: 'Delete' },
    note: 'R is a red node, B a black one. A yellow ring marks the nodes being changed.',
    cases: { recolour: 'Recolour', ll: 'LL', rr: 'RR', lr: 'LR', rl: 'RL', mixed: 'All together' },
    why: {
      recolour: 'The uncle is red: only the colours change.',
      ll: 'Black uncle, Left-Left: swap colours, rotate right.',
      rr: 'Black uncle, Right-Right: swap colours, rotate left.',
      lr: 'Black uncle, Left-Right: rotate left at the parent, then swap and rotate right.',
      rl: 'Black uncle, Right-Left: rotate right at the parent, then swap and rotate left.',
      mixed: 'Many inserts: recolouring and rotations together.',
    },
    build: 'Tree to start with',
    remove: 'Delete these',
    inserting: 'Inserting',
    deleting: 'Deleting',
    rotations: 'Rotations so far',
    empty: 'empty tree',
    say: {
      start: () => 'The tree is empty. Press Play, or step with the arrows.',
      insert: (v) => `Insert ${v} like in a search tree. A new node is red.`,
      root: (v) => `${v} is the root, so colour it black.`,
      fine: (p) => `The parent ${p} is black, so no rule is broken here.`,
      uncle: (p, u, g) => `Two reds in a row and the uncle ${u} is red: colour ${p} and ${u} black, and ${g} red.`,
      zigLeft: (p, z) => `Black uncle and a zigzag: rotate left at ${p}, so ${z} moves above it.`,
      zigRight: (p, z) => `Black uncle and a zigzag: rotate right at ${p}, so ${z} moves above it.`,
      swap: (t, g) => `Colour ${t} black and ${g} red.`,
      turnRight: (g, t) => `Rotate right at ${g}: ${t} moves up.`,
      turnLeft: (g, t) => `Rotate left at ${g}: ${t} moves up.`,
      done: (v) => `${v} is in place and every rule holds.`,
      end: (h, r) => `Done. Height of the tree: ${h}. Rotations used: ${r}.`,
    },
    del: {
      start: () => 'This is the tree. Press Play to delete values one by one.',
      down: (v, at) => `Looking for ${v}: compare with ${at}.`,
      found: (v) => `Found ${v}.`,
      notFound: (v) => `${v} is not in the tree.`,
      successor: (v, next) => `${v} has two children: swap it with ${next}, the next bigger value.`,
      removeRed: (v) => `${v} is red: remove it. Black counts do not change.`,
      redChild: (v, c) => `${v} is black with a red child: ${c} takes its place and turns black.`,
      double: (v) => `${v} is a black leaf. Removing it would leave this side one black short.`,
      case1: (s, p) => `The sibling ${s} was red: swap colours with ${p} and rotate at ${p}.`,
      case2: (s, p) => `The sibling ${s} has black children: colour it red and move the problem up to ${p}.`,
      case3: (s, near) => `The near nephew ${near} was red: rotate at the sibling ${s}.`,
      case4: (p, s) => `The far nephew is red: rotate at ${p}, ${s} moves up, and the counts are equal again.`,
      absorb: (v) => `${v} is red: colour it black, which makes up the missing black.`,
      removed: (v) => `Now remove ${v}.`,
      done: (v) => `${v} is deleted and every rule holds.`,
      end: (r) => `Done. Rotations used: ${r}.`,
    },
  },
  hinglish: {
    title: 'Red-black tree',
    modes: { insert: 'Insert', delete: 'Delete' },
    note: 'R matlab red node, B matlab black. Peela ghera badalte nodes dikhata hai.',
    cases: { recolour: 'Recolour', ll: 'LL', rr: 'RR', lr: 'LR', rl: 'RL', mixed: 'Sab ek saath' },
    why: {
      recolour: 'Uncle red hai: sirf rang badalte hain.',
      ll: 'Black uncle, Left-Left: rang badlo, right rotate.',
      rr: 'Black uncle, Right-Right: rang badlo, left rotate.',
      lr: 'Black uncle, Left-Right: parent pe left rotate, phir rang badlo aur right rotate.',
      rl: 'Black uncle, Right-Left: parent pe right rotate, phir rang badlo aur left rotate.',
      mixed: 'Kai inserts: recolour aur rotations dono.',
    },
    build: 'Shuru ka tree',
    remove: 'Inhe delete karo',
    inserting: 'Insert ho raha',
    deleting: 'Delete ho raha',
    rotations: 'Ab tak rotations',
    empty: 'khali tree',
    say: {
      start: () => 'Tree khali hai. Play dabao, ya arrows se step karo.',
      insert: (v) => `${v} search tree ki tarah daalo. Naya node red hota hai.`,
      root: (v) => `${v} root hai, toh use black karo.`,
      fine: (p) => `Parent ${p} black hai, yahan koi rule nahi toota.`,
      uncle: (p, u, g) => `Do red saath aur uncle ${u} red: ${p} aur ${u} black karo, ${g} red.`,
      zigLeft: (p, z) => `Black uncle aur zigzag: ${p} pe left rotate, ${z} upar aata hai.`,
      zigRight: (p, z) => `Black uncle aur zigzag: ${p} pe right rotate, ${z} upar aata hai.`,
      swap: (t, g) => `${t} black karo aur ${g} red.`,
      turnRight: (g, t) => `${g} pe right rotate: ${t} upar.`,
      turnLeft: (g, t) => `${g} pe left rotate: ${t} upar.`,
      done: (v) => `${v} sahi jagah pe, saare rules theek.`,
      end: (h, r) => `Ho gaya. Tree ki height: ${h}. Rotations: ${r}.`,
    },
    del: {
      start: () => 'Yeh tree hai. Play dabao aur ek ek value delete hote dekho.',
      down: (v, at) => `${v} dhoondh rahe hain: ${at} se compare karo.`,
      found: (v) => `${v} mil gaya.`,
      notFound: (v) => `${v} tree mein nahi hai.`,
      successor: (v, next) => `${v} ke do children: ise agli badi value ${next} se swap karo.`,
      removeRed: (v) => `${v} red hai: hata do. Black ginti nahi badalti.`,
      redChild: (v, c) => `${v} black hai aur child red: ${c} uski jagah leta hai aur black banta hai.`,
      double: (v) => `${v} black leaf hai. Hatane se is side ek black kam padega.`,
      case1: (s, p) => `Sibling ${s} red tha: ${p} se rang badlo aur ${p} pe rotate karo.`,
      case2: (s, p) => `Sibling ${s} ke children black: ise red karo aur problem ${p} pe le jao.`,
      case3: (s, near) => `Paas wala nephew ${near} red tha: sibling ${s} pe rotate karo.`,
      case4: (p, s) => `Door wala nephew red: ${p} pe rotate, ${s} upar, ginti phir barabar.`,
      absorb: (v) => `${v} red hai: black karo, kami poori.`,
      removed: (v) => `Ab ${v} hatao.`,
      done: (v) => `${v} delete ho gaya, saare rules theek.`,
      end: (r) => `Ho gaya. Rotations: ${r}.`,
    },
  },
};

export default function RbLab() {
  const { lang } = useStore();
  const L = TEXT[lang];
  const [mode, setMode] = useState('insert');
  const [kind, setKind] = useState('recolour');
  const [values, setValues] = useState(RB_PRESETS.recolour);
  const [start, setStart] = useState(START);
  const [remove, setRemove] = useState(REMOVE);
  const deleting = mode === 'delete';
  const frames = useMemo(() => (deleting ? rbDeleteFrames(start, remove) : rbFrames(values)), [deleting, values, start, remove]);
  const words = deleting ? L.del : L.say;
  const current = (now) => frames.slice(0, now + 1).findLast((x) => x.say[0] === (deleting ? 'found' : 'insert'))?.say[1] ?? '';

  return (
    <figure className="widget">
      <p className="widget-title">{L.title}</p>
      <div className="segmented" role="group" aria-label={L.title}>
        {Object.entries(L.modes).map(([key, name]) => (
          <button key={key} aria-pressed={mode === key} onClick={() => setMode(key)}>
            {name}
          </button>
        ))}
      </div>
      {deleting ? (
        <>
          <NumbersForm label={L.build} start={start} max={10} onRun={setStart} />
          <NumbersForm label={L.remove} start={remove} min={1} max={10} onRun={setRemove} />
        </>
      ) : (
        <>
          <div className="segmented choices" role="group" aria-label={L.title}>
            {Object.entries(L.cases).map(([key, name]) => (
              <button
                key={key}
                aria-pressed={kind === key}
                onClick={() => {
                  setKind(key);
                  setValues(RB_PRESETS[key]);
                }}
              >
                {name}
              </button>
            ))}
          </div>
          {kind !== 'own' && <p className="widget-note">{L.why[kind]}</p>}
          <NumbersForm
            key={kind}
            start={values}
            max={10}
            onRun={(next) => {
              setKind('own');
              setValues(next);
            }}
          />
        </>
      )}
      <p className="widget-note">{L.note}</p>
      <Player
        key={deleting ? `d ${start} / ${remove}` : `i ${values}`}
        frames={frames}
        say={(f) => words[f.say[0]](...f.say.slice(1))}
        code={deleting ? RB_DELETE_CODE : RB_CODE}
        panel={(f, now) => [
          [deleting ? L.deleting : L.inserting, current(now)],
          [L.rotations, f.rotations],
        ]}
        state={(f) => Object.entries(f.colour).map(([v, c]) => `${v}${c === 'red' ? 'R' : 'B'}`).join(' ') || '—'}
      >
        {(f) => {
          if (!f.tree) return <p className="widget-note">{L.empty}</p>;
          const shape = paint(binaryShape(f.tree), (n) => `is-${f.colour[n.text]}${f.mark.includes(Number(n.text)) ? ' is-mark' : ''}`);
          // the letter says the colour too, for readers who cannot tell red from black
          const nodes = shape.nodes.map((n) => ({ ...n, badge: f.colour[n.text] === 'red' ? 'R' : 'B' }));
          const byId = new Map(nodes.map((n) => [n.id, n]));
          return <TreeDrawing nodes={nodes} edges={shape.edges.map((e) => ({ from: byId.get(e.from.id), to: byId.get(e.to.id) }))} label={L.title} />;
        }}
      </Player>
    </figure>
  );
}
