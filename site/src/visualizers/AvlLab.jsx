import { useMemo, useState } from 'react';
import Player from './Player.jsx';
import NumbersForm from './NumbersForm.jsx';
import TreeDrawing from '../components/TreeDrawing.jsx';
import { useStore } from '../lib/store.jsx';
import { binaryShape, paint } from '../lib/tree.js';
import { avlFrames, avlDeleteFrames, AVL_PRESETS, AVL_CODE, AVL_DELETE_CODE } from '../lib/avl.js';

const plus = (n) => (n > 0 ? `+${n}` : n);
const START = [30, 45, 40, 15, 10, 35, 20, 25, 50, 5];
const REMOVE = [30, 50, 35, 10];

const TEXT = {
  en: {
    title: 'AVL rotations',
    modes: { insert: 'Insert', delete: 'Delete' },
    note: 'bf is the balance factor: height of the left side minus height of the right side. It must stay −1, 0 or +1.',
    cases: { ll: 'LL', rr: 'RR', lr: 'LR', rl: 'RL', mixed: 'All together' },
    why: {
      ll: 'Left-Left: the new value went left, then left. One right rotation.',
      rr: 'Right-Right: the new value went right, then right. One left rotation.',
      lr: 'Left-Right: left, then right. Rotate left on the child, then right.',
      rl: 'Right-Left: right, then left. Rotate right on the child, then left.',
      mixed: 'Many inserts: watch which rotation each one needs.',
    },
    build: 'Tree to start with',
    remove: 'Delete these',
    inserting: 'Inserting',
    deleting: 'Deleting',
    done: 'Rotations so far',
    empty: 'empty tree',
    say: {
      start: () => 'The tree is empty. Press Play, or step with the arrows.',
      insert: (v) => `Insert ${v} where a search tree would put it.`,
      unbalanced: (n, bf, kind) => `Node ${n} has balance ${plus(bf)}: too heavy. This is the ${kind} case.`,
      ll: (n, up) => `Right rotation at ${n}: ${up} moves up, ${n} becomes its right child.`,
      rr: (n, up) => `Left rotation at ${n}: ${up} moves up, ${n} becomes its left child.`,
      lr1: (c, g) => `Step 1 of 2: rotate left at ${c}, so ${g} moves above it. Now it is a straight left line.`,
      lr2: (n, up) => `Step 2 of 2: rotate right at ${n}: ${up} moves up.`,
      rl1: (c, g) => `Step 1 of 2: rotate right at ${c}, so ${g} moves above it. Now it is a straight right line.`,
      rl2: (n, up) => `Step 2 of 2: rotate left at ${n}: ${up} moves up.`,
      balanced: (v) => `After ${v}, every node is balanced.`,
      end: (h, r) => `Done. Height of the tree: ${h}. Rotations used: ${r}.`,
    },
    del: {
      start: () => 'This is the tree. Press Play to delete values one by one.',
      down: (v, at) => `Looking for ${v}: compare with ${at}.`,
      found: (v) => `Found ${v}.`,
      notFound: (v) => `${v} is not in the tree.`,
      successor: (v, next) => `${v} has two children: swap it with ${next}, the next bigger value.`,
      leaf: (v) => `Remove ${v}. Now check the balance of every node above it.`,
      oneChild: (v, c) => `Remove ${v}: its only child ${c} takes its place. Now check the nodes above.`,
      done: (v) => `${v} is deleted and every node is balanced.`,
      end: (h, r) => `Done. Height of the tree: ${h}. Rotations used: ${r}.`,
    },
  },
  hinglish: {
    title: 'AVL rotations',
    modes: { insert: 'Insert', delete: 'Delete' },
    note: 'bf matlab balance factor: left side ki height minus right side ki height. Yeh −1, 0 ya +1 hi rehna chahiye.',
    cases: { ll: 'LL', rr: 'RR', lr: 'LR', rl: 'RL', mixed: 'Sab ek saath' },
    why: {
      ll: 'Left-Left: nayi value left, phir left gayi. Ek right rotation.',
      rr: 'Right-Right: nayi value right, phir right gayi. Ek left rotation.',
      lr: 'Left-Right: left, phir right. Child pe left rotate, phir right.',
      rl: 'Right-Left: right, phir left. Child pe right rotate, phir left.',
      mixed: 'Kai inserts: dekho har ek ko kaunsa rotation chahiye.',
    },
    build: 'Shuru ka tree',
    remove: 'Inhe delete karo',
    inserting: 'Insert ho raha',
    deleting: 'Delete ho raha',
    done: 'Ab tak rotations',
    empty: 'khali tree',
    say: {
      start: () => 'Tree khali hai. Play dabao, ya arrows se step karo.',
      insert: (v) => `${v} wahan daalo jahan search tree rakhta.`,
      unbalanced: (n, bf, kind) => `Node ${n} ka balance ${plus(bf)}: zyada bhaari. Yeh ${kind} case hai.`,
      ll: (n, up) => `${n} pe right rotation: ${up} upar, ${n} uska right child.`,
      rr: (n, up) => `${n} pe left rotation: ${up} upar, ${n} uska left child.`,
      lr1: (c, g) => `Step 1 of 2: ${c} pe left rotate, ${g} uske upar. Ab seedhi left line.`,
      lr2: (n, up) => `Step 2 of 2: ${n} pe right rotate: ${up} upar.`,
      rl1: (c, g) => `Step 1 of 2: ${c} pe right rotate, ${g} uske upar. Ab seedhi right line.`,
      rl2: (n, up) => `Step 2 of 2: ${n} pe left rotate: ${up} upar.`,
      balanced: (v) => `${v} ke baad har node balanced hai.`,
      end: (h, r) => `Ho gaya. Tree ki height: ${h}. Rotations: ${r}.`,
    },
    del: {
      start: () => 'Yeh tree hai. Play dabao aur ek ek value delete hote dekho.',
      down: (v, at) => `${v} dhoondh rahe hain: ${at} se compare karo.`,
      found: (v) => `${v} mil gaya.`,
      notFound: (v) => `${v} tree mein nahi hai.`,
      successor: (v, next) => `${v} ke do children: ise agli badi value ${next} se swap karo.`,
      leaf: (v) => `${v} hatao. Ab upar ke har node ka balance check karo.`,
      oneChild: (v, c) => `${v} hatao: akela child ${c} uski jagah leta hai. Ab upar check karo.`,
      done: (v) => `${v} delete ho gaya, har node balanced.`,
      end: (h, r) => `Ho gaya. Tree ki height: ${h}. Rotations: ${r}.`,
    },
  },
};

export default function AvlLab() {
  const { lang } = useStore();
  const L = TEXT[lang];
  const [mode, setMode] = useState('insert');
  const [kind, setKind] = useState('ll');
  const [values, setValues] = useState(AVL_PRESETS.ll);
  const [start, setStart] = useState(START);
  const [remove, setRemove] = useState(REMOVE);
  const deleting = mode === 'delete';
  const frames = useMemo(() => (deleting ? avlDeleteFrames(start, remove) : avlFrames(values)), [deleting, values, start, remove]);
  // a rotation reads the same whether an insert or a delete caused it
  const words = deleting ? { ...L.say, ...L.del } : L.say;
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
                  setValues(AVL_PRESETS[key]);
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
        code={deleting ? AVL_DELETE_CODE : AVL_CODE}
        panel={(f, now) => [
          [deleting ? L.deleting : L.inserting, current(now)],
          [L.done, f.rotations],
        ]}
        state={(f) => Object.entries(f.bf).map(([v, b]) => `${v}(${plus(b)})`).join(' ') || '—'}
      >
        {(f) => {
          if (!f.tree) return <p className="widget-note">{L.empty}</p>;
          const shape = paint(binaryShape(f.tree), (n) => (f.mark.includes(Number(n.text)) ? 'is-now' : ''));
          const nodes = shape.nodes.map((n) => ({ ...n, badge: `bf ${plus(f.bf[n.text])}`, state: Math.abs(f.bf[n.text]) > 1 ? 'is-rel' : n.state }));
          const byId = new Map(nodes.map((n) => [n.id, n]));
          return <TreeDrawing nodes={nodes} edges={shape.edges.map((e) => ({ from: byId.get(e.from.id), to: byId.get(e.to.id) }))} label={L.title} />;
        }}
      </Player>
    </figure>
  );
}
