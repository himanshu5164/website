import { useMemo, useState } from 'react';
import Player from './Player.jsx';
import NumbersForm from './NumbersForm.jsx';
import { useStore } from '../lib/store.jsx';
import TreeDrawing from '../components/TreeDrawing.jsx';
import { binaryShape, paint } from '../lib/tree.js';
import { walkFrames, deleteFrames, layout, TREE, WALKS, DELETES } from '../lib/stories.js';
import { STORY_CODE } from '../lib/storyCode.js';

const WALK_NAMES = { preorder: 'Preorder', inorder: 'Inorder', postorder: 'Postorder', level: 'Level order' };

const TEXT = {
  en: {
    walkTitle: 'Walk through a tree',
    deleteTitle: 'Delete from a search tree',
    rule: {
      preorder: 'Node first, then left, then right.',
      inorder: 'Left first, then node, then right.',
      postorder: 'Left, then right, then the node.',
      level: 'Level by level, left to right.',
    },
    cases: { 20: 'Leaf (20)', 70: 'One child (70)', 30: 'Two children (30)' },
    output: 'Printed',
    at: 'At node',
    target: 'Deleting',
    values: 'Tree in order',
    stack: 'Path (stack)',
    queue: 'Waiting (queue)',
    tree: 'Binary search tree',
    walk: { start: () => 'Press Play, or step with the arrows.', arrive: (v) => `Go to ${v}.`, visit: (v) => `Print ${v}.`, done: (o) => `Done: ${o}.` },
    del: {
      want: (v) => `We want to delete ${v}.`,
      goLeft: (t, v) => `${t} is smaller than ${v}: go left.`,
      goRight: (t, v) => `${t} is bigger than ${v}: go right.`,
      found: (v) => `Found ${v}.`,
      leaf: (v) => `${v} has no children.`,
      cut: (v) => `Remove ${v}. Nothing else changes.`,
      one: (v, c) => `${v} has one child, ${c}.`,
      lifted: (c) => `${c} moves up into the empty place.`,
      two: (v) => `${v} has two children. Find the smallest value on its right.`,
      stepRight: (v) => `Step right to ${v}.`,
      stepLeft: (v) => `Keep going left: ${v}.`,
      copy: (v, t) => `Copy ${v} over ${t}.`,
      removeCopy: (v) => `Remove the old ${v} below. The tree is still in order.`,
    },
  },
  hinglish: {
    walkTitle: 'Tree pe chalo',
    deleteTitle: 'Search tree se delete',
    rule: {
      preorder: 'Pehle node, phir left, phir right.',
      inorder: 'Pehle left, phir node, phir right.',
      postorder: 'Left, phir right, phir node.',
      level: 'Level by level, left se right.',
    },
    cases: { 20: 'Leaf (20)', 70: 'Ek bachcha (70)', 30: 'Do bachche (30)' },
    output: 'Print hua',
    at: 'Abhi node',
    target: 'Delete ho raha',
    values: 'Tree order mein',
    stack: 'Raasta (stack)',
    queue: 'Wait mein (queue)',
    tree: 'Binary search tree',
    walk: { start: () => 'Play dabao, ya arrows se step karo.', arrive: (v) => `${v} pe jao.`, visit: (v) => `${v} print karo.`, done: (o) => `Ho gaya: ${o}.` },
    del: {
      want: (v) => `${v} delete karna hai.`,
      goLeft: (t, v) => `${t}, ${v} se chhota: left jao.`,
      goRight: (t, v) => `${t}, ${v} se bada: right jao.`,
      found: (v) => `${v} mil gaya.`,
      leaf: (v) => `${v} ka koi bachcha nahi.`,
      cut: (v) => `${v} hata do. Baaki kuch nahi badalta.`,
      one: (v, c) => `${v} ka ek bachcha hai, ${c}.`,
      lifted: (c) => `${c} upar khali jagah pe aata hai.`,
      two: (v) => `${v} ke do bachche hain. Right side ki sabse chhoti value dhoondho.`,
      stepRight: (v) => `Right jao: ${v}.`,
      stepLeft: (v) => `Left jaate raho: ${v}.`,
      copy: (v, t) => `${v} ko ${t} ki jagah likho.`,
      removeCopy: (v) => `Neeche wala purana ${v} hatao. Tree ab bhi order mein hai.`,
    },
  },
};

const asArrays = (node) => node && [node.value, asArrays(node.left), asArrays(node.right)];

function Tree({ tree, now, seen = [], label }) {
  const state = (n) => (Number(n.text) === now ? 'is-now' : seen.includes(Number(n.text)) ? 'is-done' : '');
  return <TreeDrawing {...paint(binaryShape(asArrays(tree)), state)} label={label} />;
}

const inOrder = (tree) => layout(tree).nodes.map((n) => n.value).join(' ');

function Choices({ options, value, onPick, label, names }) {
  return (
    <div className="segmented choices" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o} aria-pressed={value === o} onClick={() => onPick(o)}>
          {names[o]}
        </button>
      ))}
    </div>
  );
}

export default function TreeWalk() {
  const { lang } = useStore();
  const L = TEXT[lang];
  const [kind, setKind] = useState('preorder');
  const [values, setValues] = useState(TREE);
  const frames = useMemo(() => walkFrames(kind, values), [kind, values]);
  return (
    <figure className="widget">
      <p className="widget-title">{L.walkTitle}</p>
      <Choices options={WALKS} value={kind} onPick={setKind} label={L.walkTitle} names={WALK_NAMES} />
      <p className="widget-note">{L.rule[kind]}</p>
      <NumbersForm start={TREE} max={7} onRun={setValues} />
      <Player
        key={`${kind} ${values}`}
        frames={frames}
        say={(f) => L.walk[f.say[0]](...f.say.slice(1))}
        code={STORY_CODE[kind]}
        panel={(f) => [[L.at, f.now ?? ''], [kind === 'level' ? L.queue : L.stack, f.waiting.join(', ')], [L.output, f.out.join(' ')]]}
        state={(f) => f.out.join(' ') || '—'}
      >
        {(f) => <Tree tree={f.tree} now={f.now} seen={f.out} label={L.tree} />}
      </Player>
    </figure>
  );
}

export function TreeDelete() {
  const { lang } = useStore();
  const L = TEXT[lang];
  const [target, setTarget] = useState(DELETES[0]);
  const frames = useMemo(() => deleteFrames(target), [target]);
  return (
    <figure className="widget">
      <p className="widget-title">{L.deleteTitle}</p>
      <Choices options={DELETES} value={target} onPick={setTarget} label={L.deleteTitle} names={L.cases} />
      <Player
        key={target}
        frames={frames}
        say={(f) => L.del[f.say[0]](...f.say.slice(1))}
        code={STORY_CODE.delete}
        panel={(f) => [[L.target, target], [L.at, f.now ?? ''], [L.values, inOrder(f.tree)]]}
        state={(f) => inOrder(f.tree)}
      >
        {(f) => <Tree tree={f.tree} now={f.now} label={L.tree} />}
      </Player>
    </figure>
  );
}
