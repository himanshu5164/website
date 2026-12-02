import { useMemo, useState } from 'react';
import Player from './Player.jsx';
import NumbersForm from './NumbersForm.jsx';
import TreeDrawing from '../components/TreeDrawing.jsx';
import { useStore } from '../lib/store.jsx';
import { bFrames, bShape, B_PRESETS, B_CODE, BPLUS_CODE, ORDERS } from '../lib/balanced.js';
import { bDeleteFrames, B_DELETE_CODE, BPLUS_DELETE_CODE } from '../lib/deletes.js';

const REMOVE = [70, 60, 25, 30, 40];

const TEXT = {
  en: {
    modes: { insert: 'Insert', delete: 'Delete' },
    order: (m) => `Order ${m}`,
    note: 'Order m: a node has at most m children and m − 1 keys. Yellow marks the nodes in use.',
    linked: 'The dashed lines link the leaves in order.',
    build: 'Tree to start with',
    remove: 'Delete these',
    inserting: 'Inserting',
    deleting: 'Deleting',
    most: 'Most keys in a node',
    splits: 'Splits so far',
    merges: 'Merges so far',
    empty: 'empty tree',
    say: {
      start: (m, k) => `Order ${m}: a node holds at most ${k} keys. Press Play, or step with the arrows.`,
      down: (v, keys) => `Where does ${v} belong? Compare with ${keys} and go down.`,
      add: (v, keys) => `Put ${v} in this leaf: ${keys}.`,
      full: (keys, k) => `${keys} has more than ${k} keys: it must split.`,
      moveUp: (up) => `Split. The middle key ${up} moves up to the parent.`,
      moveRoot: (up) => `Split. The middle key ${up} moves up and becomes a new root: the tree grows taller.`,
      copyUp: (up) => `Split the leaf. A copy of ${up} goes up; ${up} also stays in the right leaf.`,
      copyRoot: (up) => `Split the leaf. A copy of ${up} makes a new root; ${up} also stays in the right leaf.`,
      done: (v) => `${v} is in. All leaves are at the same depth.`,
      end: (d, s) => `Done. Leaf depth: ${d}. Splits: ${s}.`,
    },
    del: {
      start: (m, k) => `Order ${m}: a leaf must keep at least ${k} key(s). Press Play to delete keys.`,
      down: (v, keys) => `Looking for ${v}: compare with ${keys} and go down.`,
      notFound: (v) => `${v} is not in the tree.`,
      replace: (v, moved) => `${v} is in an inner node: put ${moved}, the key just before it, in its place and take ${moved} out of the leaf.`,
      remove: (v, keys) => `Remove ${v} from the leaf. Left there: ${keys || 'nothing'}.`,
      underflow: (keys, k) => `This node (${keys || 'empty'}) has fewer than ${k} key(s): fix it.`,
      borrowLeft: (up) => `Borrow from the left sibling. The parent key is now ${up}.`,
      borrowRight: (up) => `Borrow from the right sibling. The parent key is now ${up}.`,
      merge: (k, keys) => `No sibling can spare a key: merge, pulling ${k} down. New node: ${keys}.`,
      mergeLeaf: (k, keys) => `No sibling can spare a key: merge the two leaves into ${keys} and drop the guide key ${k}.`,
      shrink: () => 'The root has no keys left, so it goes: the tree is one level shorter.',
      done: (v) => `${v} is deleted. All leaves are at the same depth.`,
      end: (m) => `Done. Merges: ${m}.`,
    },
  },
  hinglish: {
    modes: { insert: 'Insert', delete: 'Delete' },
    order: (m) => `Order ${m}`,
    note: 'Order m: node ke zyada se zyada m children aur m − 1 keys. Peela use ho rahe nodes dikhata hai.',
    linked: 'Dashed lines leaves ko order mein jodti hain.',
    build: 'Shuru ka tree',
    remove: 'Inhe delete karo',
    inserting: 'Insert ho raha',
    deleting: 'Delete ho raha',
    most: 'Node mein max keys',
    splits: 'Ab tak splits',
    merges: 'Ab tak merges',
    empty: 'khali tree',
    say: {
      start: (m, k) => `Order ${m}: ek node mein max ${k} keys. Play dabao, ya arrows se step karo.`,
      down: (v, keys) => `${v} kahan jayega? ${keys} se compare karke neeche jao.`,
      add: (v, keys) => `${v} is leaf mein daalo: ${keys}.`,
      full: (keys, k) => `${keys} mein ${k} se zyada keys: split karna padega.`,
      moveUp: (up) => `Split. Beech wali key ${up} parent mein upar jaati hai.`,
      moveRoot: (up) => `Split. Beech wali key ${up} upar jaake naya root banti hai: tree lamba hota hai.`,
      copyUp: (up) => `Leaf split. ${up} ki copy upar jaati hai; ${up} right leaf mein bhi rehti hai.`,
      copyRoot: (up) => `Leaf split. ${up} ki copy naya root banati hai; ${up} right leaf mein bhi rehti hai.`,
      done: (v) => `${v} aa gaya. Saare leaves ek hi depth pe.`,
      end: (d, s) => `Ho gaya. Leaf depth: ${d}. Splits: ${s}.`,
    },
    del: {
      start: (m, k) => `Order ${m}: leaf mein kam se kam ${k} key. Play dabake keys delete karo.`,
      down: (v, keys) => `${v} dhoondh rahe hain: ${keys} se compare karke neeche jao.`,
      notFound: (v) => `${v} tree mein nahi hai.`,
      replace: (v, moved) => `${v} inner node mein hai: uski jagah usse theek pehle wali key ${moved} rakho, aur ${moved} leaf se nikalo.`,
      remove: (v, keys) => `Leaf se ${v} hatao. Wahan bacha: ${keys || 'kuch nahi'}.`,
      underflow: (keys, k) => `Is node (${keys || 'khali'}) mein ${k} se kam keys: theek karo.`,
      borrowLeft: (up) => `Left sibling se udhaar lo. Parent key ab ${up}.`,
      borrowRight: (up) => `Right sibling se udhaar lo. Parent key ab ${up}.`,
      merge: (k, keys) => `Koi sibling key nahi de sakta: merge karo, ${k} neeche lao. Naya node: ${keys}.`,
      mergeLeaf: (k, keys) => `Koi sibling key nahi de sakta: dono leaves ko ${keys} mein merge karo aur guide key ${k} hatao.`,
      shrink: () => 'Root mein koi key nahi, toh woh gaya: tree ek level chhota.',
      done: (v) => `${v} delete ho gaya. Saare leaves ek hi depth pe.`,
      end: (m) => `Ho gaya. Merges: ${m}.`,
    },
  },
};

// plus turns the B tree lesson into the B+ tree lesson
export default function BTreeLab({ plus = false }) {
  const { lang } = useStore();
  const L = TEXT[lang];
  const title = plus ? 'B+ tree' : 'B tree';
  const [mode, setMode] = useState('insert');
  const [order, setOrder] = useState(3);
  const [values, setValues] = useState(B_PRESETS);
  const [remove, setRemove] = useState(REMOVE);
  const deleting = mode === 'delete';
  const frames = useMemo(() => (deleting ? bDeleteFrames(values, order, plus, remove) : bFrames(values, order, plus)), [deleting, values, order, plus, remove]);
  const words = deleting ? L.del : L.say;
  const code = deleting ? (plus ? BPLUS_DELETE_CODE : B_DELETE_CODE) : plus ? BPLUS_CODE : B_CODE;
  // the key being worked on: the last step that named it
  const current = (now) => frames.slice(0, now + 1).findLast((x) => ['down', 'add', 'remove', 'replace'].includes(x.say[0]))?.say[1] ?? '';

  return (
    <figure className="widget">
      <p className="widget-title">{title}</p>
      <div className="segmented" role="group" aria-label={title}>
        {Object.entries(L.modes).map(([key, name]) => (
          <button key={key} aria-pressed={mode === key} onClick={() => setMode(key)}>
            {name}
          </button>
        ))}
      </div>
      <div className="segmented is-three linked-where" role="group" aria-label={title}>
        {ORDERS.map((m) => (
          <button key={m} aria-pressed={order === m} onClick={() => setOrder(m)}>
            {L.order(m)}
          </button>
        ))}
      </div>
      <p className="widget-note">
        {L.note} {plus && L.linked}
      </p>
      <NumbersForm label={deleting ? L.build : undefined} start={values} max={12} onRun={setValues} />
      {deleting && <NumbersForm label={L.remove} start={remove} min={1} max={12} onRun={setRemove} />}
      <Player
        key={`${mode} ${order} ${values} / ${remove}`}
        frames={frames}
        say={(f) => words[f.say[0]](...f.say.slice(1))}
        code={code}
        panel={(f, now) => [
          [deleting ? L.deleting : L.inserting, current(now)],
          [L.most, order - 1],
          deleting ? [L.merges, f.merges] : [L.splits, f.splits],
        ]}
        state={(f) => (f.tree ? bShape(f.tree).nodes.sort((a, b) => a.depth - b.depth || a.column - b.column).map((n) => `[${n.text}]`).join(' ') : '—')}
      >
        {(f) => {
          if (!f.tree) return <p className="widget-note">{L.empty}</p>;
          const shape = bShape(f.tree, plus);
          const nodes = shape.nodes.map((n) => ({ ...n, state: f.mark.includes(n.id) ? 'is-now' : '' }));
          const byId = new Map(nodes.map((n) => [n.id, n]));
          return <TreeDrawing nodes={nodes} edges={shape.edges.map((e) => ({ ...e, from: byId.get(e.from.id), to: byId.get(e.to.id) }))} label={title} />;
        }}
      </Player>
    </figure>
  );
}
