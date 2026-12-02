import { useMemo, useState } from 'react';
import Player from './Player.jsx';
import TreeDrawing from '../components/TreeDrawing.jsx';
import { useStore } from '../lib/store.jsx';
import { TREE_PRESETS, TREE_ALGOS, TREE_CODE, RELATIONS, parseTree, analyse, related, downPath, place, treeFrames } from '../lib/tree.js';

const list = (a) => a.join(', ');

const TEXT = {
  en: {
    title: 'Explore a tree',
    modes: { explore: 'Explore nodes', animate: 'Animate' },
    example: 'Example tree',
    presets: { binary: 'Binary tree', general: 'General tree', skewed: 'Skewed tree', own: 'My own tree' },
    own: 'One line per parent, like  A: B C',
    build: 'Build tree',
    show: 'Show on every node',
    labels: { none: 'Nothing', depth: 'Depth (level)', height: 'Height', degree: 'Degree' },
    tap: 'Tap a node, then tap a word below.',
    about: (x) => `About node ${x}`,
    none: 'none',
    relations: { parent: 'Parent', children: 'Children', siblings: 'Siblings', ancestors: 'Ancestors', descendants: 'Descendants', subtree: 'Subtree', path: 'Depth / level', down: 'Height' },
    facts: 'This tree',
    factNames: { nodes: 'Nodes', edges: 'Edges (nodes − 1)', root: 'Root', leaves: 'Leaves', internal: 'Internal nodes', order: 'Order (biggest degree)', height: 'Height of tree' },
    legend: 'Yellow: chosen node. Pink: its relatives.',
    walkLegend: 'Yellow: being worked on. Blue: waiting in the call stack. Green: finished.',
    algos: { depth: 'Depth of every node (top-down)', height: 'Height of every node (bottom-up)', degree: 'Degree, leaves and order' },
    algo: 'What to work out',
    stack: 'Call stack (top first)',
    written: 'Written so far',
    say: {
      parent: (x, r) => (r.length ? `Parent of ${x} is ${r[0]}: the node directly above it, one edge up.` : `${x} is the root, so it has no parent.`),
      children: (x, r) => (r.length ? `Children of ${x}: ${list(r)}, the nodes directly below it. So the degree of ${x} is ${r.length}.` : `${x} has no children, so it is a leaf with degree 0.`),
      siblings: (x, r, p) => (r.length ? `Siblings of ${x}: ${list(r)}. They have the same parent, ${p}.` : p ? `${x} is the only child of ${p}, so it has no siblings.` : 'The root has no siblings.'),
      ancestors: (x, r) => (r.length ? `Ancestors of ${x}: ${list(r)}, every node on the way up to the root.` : `${x} is the root, so it has no ancestors.`),
      descendants: (x, r) => (r.length ? `Descendants of ${x}: ${list(r)}, every node below it.` : `${x} is a leaf, so it has no descendants.`),
      subtree: (x, r) => `The subtree of ${x} is ${x} with all its descendants: ${list([x, ...r])}.`,
      path: (x, r) => (r.length ? `Path from the root: ${[...r].reverse().concat(x).join(' – ')}. Edges on it: ${r.length}. So the depth of ${x} is ${r.length}, and it is on level ${r.length}.` : `${x} is the root: depth 0, level 0.`),
      down: (x, r) => (r.length ? `Longest path down: ${[x, ...r].join(' – ')}. Edges on it: ${r.length}. So the height of ${x} is ${r.length}.` : `${x} is a leaf: no edges below it, so its height is 0.`),
    },
    walk: {
      depth: {
        start: (root) => `Depth is measured from the top. The root ${root} has depth 0.`,
        call: (x, d) => `Call DEPTH(${x}, ${d}) and put it on the call stack.`,
        set: (x, d) => (d ? `Depth of ${x} is ${d}: count the edges from the root. So ${x} is on level ${d}.` : `${x} is the root: depth 0, level 0.`),
        leaf: (x) => `${x} has no children, so go back up.`,
        child: (x, c, d) => `Child ${c} of ${x} is one level lower: its depth will be ${d}.`,
        end: (h) => `Done. The deepest depth is ${h}, so the height of the tree is ${h}.`,
      },
      height: {
        start: () => 'Height is measured from the bottom. Children must finish before their parent.',
        call: (x) => `Call HEIGHT(${x}) and put it on the call stack.`,
        leaf: (x) => `${x} is a leaf: no edges below it, so its height is 0.`,
        has: (x, c) => `${x} has children (${c}), so it is not a leaf.`,
        init: (x) => `maxH of ${x} starts at 0. It keeps the tallest child.`,
        next: (x, c) => `Pause ${x} and find the height of ${c}.`,
        back: (x, c, v, old, max) => `Back at ${x}: ${c} has height ${v}. maxH = max(${old}, ${v}) = ${max}.`,
        ret: (x, max, h) => `All children of ${x} are done. Height of ${x} = 1 + ${max} = ${h}.`,
        end: (root, h) => `Done. The height of the tree is the height of ${root}: ${h}.`,
      },
      degree: {
        start: (order) => `Visit every node once (${order}) and count its children.`,
        count: (x, n, c) => (n ? `${x} has children ${c}, so its degree is ${n}.` : `${x} has no children, so its degree is 0.`),
        isLeaf: (x) => `Degree 0: ${x} is a leaf.`,
        isInternal: (x, n) => `Degree ${n}: ${x} is an internal node.`,
        end: (max, leaves, inner, n) => `Done. Order of the tree: ${max}. Leaves: ${leaves}. Internal: ${inner}. Edges: ${n} − 1 = ${n - 1}.`,
      },
    },
    errors: {
      empty: () => 'Type at least one line, like  A: B C',
      name: (x) => `"${x}" is not a valid name. Use 1 to 4 letters or digits.`,
      self: (x) => `${x} cannot be its own child.`,
      twoParents: (x) => `${x} has two parents. In a tree every node except the root has exactly one.`,
      cycle: () => 'These edges make a loop. A tree has no cycle.',
      manyRoots: (r) => `A tree has one root, but ${r} have no parent.`,
      tooBig: (n) => `Keep the tree to ${n} nodes or fewer.`,
    },
  },
  hinglish: {
    title: 'Tree explore karo',
    modes: { explore: 'Nodes dekho', animate: 'Animation' },
    example: 'Example tree',
    presets: { binary: 'Binary tree', general: 'General tree', skewed: 'Skewed tree', own: 'Mera tree' },
    own: 'Har parent ki ek line, jaise  A: B C',
    build: 'Tree banao',
    show: 'Har node pe dikhao',
    labels: { none: 'Kuch nahi', depth: 'Depth (level)', height: 'Height', degree: 'Degree' },
    tap: 'Node pe tap karo, phir neeche koi shabd tap karo.',
    about: (x) => `Node ${x} ke baare mein`,
    none: 'koi nahi',
    relations: { parent: 'Parent', children: 'Children', siblings: 'Siblings', ancestors: 'Ancestors', descendants: 'Descendants', subtree: 'Subtree', path: 'Depth / level', down: 'Height' },
    facts: 'Yeh tree',
    factNames: { nodes: 'Nodes', edges: 'Edges (nodes − 1)', root: 'Root', leaves: 'Leaves', internal: 'Internal nodes', order: 'Order (sabse badi degree)', height: 'Tree ki height' },
    legend: 'Peela: chuna hua node. Gulabi: uske rishtedaar.',
    walkLegend: 'Peela: abhi kaam ho raha. Neela: call stack mein wait. Hara: ho gaya.',
    algos: { depth: 'Har node ki depth (upar se neeche)', height: 'Har node ki height (neeche se upar)', degree: 'Degree, leaves aur order' },
    algo: 'Kya nikalna hai',
    stack: 'Call stack (top pehle)',
    written: 'Ab tak likha',
    say: {
      parent: (x, r) => (r.length ? `${x} ka parent ${r[0]} hai: theek upar wala node, ek edge upar.` : `${x} root hai, toh iska parent nahi.`),
      children: (x, r) => (r.length ? `${x} ke children: ${list(r)}, theek neeche wale nodes. Toh ${x} ki degree ${r.length}.` : `${x} ka koi child nahi, toh yeh leaf hai, degree 0.`),
      siblings: (x, r, p) => (r.length ? `${x} ke siblings: ${list(r)}. Inka parent same hai, ${p}.` : p ? `${x}, ${p} ka akela child hai, toh sibling nahi.` : 'Root ka sibling nahi hota.'),
      ancestors: (x, r) => (r.length ? `${x} ke ancestors: ${list(r)}, root tak raaste ke saare nodes.` : `${x} root hai, toh ancestor nahi.`),
      descendants: (x, r) => (r.length ? `${x} ke descendants: ${list(r)}, neeche ke saare nodes.` : `${x} leaf hai, toh descendant nahi.`),
      subtree: (x, r) => `${x} ka subtree matlab ${x} aur uske saare descendants: ${list([x, ...r])}.`,
      path: (x, r) => (r.length ? `Root se raasta: ${[...r].reverse().concat(x).join(' – ')}. Edges: ${r.length}. Toh ${x} ki depth ${r.length}, level ${r.length}.` : `${x} root hai: depth 0, level 0.`),
      down: (x, r) => (r.length ? `Neeche ka sabse lamba raasta: ${[x, ...r].join(' – ')}. Edges: ${r.length}. Toh ${x} ki height ${r.length}.` : `${x} leaf hai: neeche koi edge nahi, height 0.`),
    },
    walk: {
      depth: {
        start: (root) => `Depth upar se naapte hain. Root ${root} ki depth 0.`,
        call: (x, d) => `DEPTH(${x}, ${d}) call karo aur call stack pe rakho.`,
        set: (x, d) => (d ? `${x} ki depth ${d}: root se edges gino. Toh ${x} level ${d} pe.` : `${x} root hai: depth 0, level 0.`),
        leaf: (x) => `${x} ka child nahi, wapas upar jao.`,
        child: (x, c, d) => `${x} ka child ${c} ek level neeche: uski depth ${d} hogi.`,
        end: (h) => `Ho gaya. Sabse gehri depth ${h}, toh tree ki height ${h}.`,
      },
      height: {
        start: () => 'Height neeche se naapte hain. Parent se pehle bachche khatam hone chahiye.',
        call: (x) => `HEIGHT(${x}) call karo aur call stack pe rakho.`,
        leaf: (x) => `${x} leaf hai: neeche edge nahi, height 0.`,
        has: (x, c) => `${x} ke children (${c}) hain, toh leaf nahi.`,
        init: (x) => `${x} ka maxH 0 se shuru. Yeh sabse lamba child yaad rakhta hai.`,
        next: (x, c) => `${x} ko roko aur ${c} ki height nikalo.`,
        back: (x, c, v, old, max) => `${x} pe wapas: ${c} ki height ${v}. maxH = max(${old}, ${v}) = ${max}.`,
        ret: (x, max, h) => `${x} ke saare children ho gaye. ${x} ki height = 1 + ${max} = ${h}.`,
        end: (root, h) => `Ho gaya. Tree ki height matlab ${root} ki height: ${h}.`,
      },
      degree: {
        start: (order) => `Har node pe ek baar jao (${order}) aur children gino.`,
        count: (x, n, c) => (n ? `${x} ke children ${c}, toh degree ${n}.` : `${x} ka child nahi, toh degree 0.`),
        isLeaf: (x) => `Degree 0: ${x} leaf hai.`,
        isInternal: (x, n) => `Degree ${n}: ${x} internal node hai.`,
        end: (max, leaves, inner, n) => `Ho gaya. Tree ka order: ${max}. Leaves: ${leaves}. Internal: ${inner}. Edges: ${n} − 1 = ${n - 1}.`,
      },
    },
    errors: {
      empty: () => 'Kam se kam ek line likho, jaise  A: B C',
      name: (x) => `"${x}" sahi naam nahi. 1 se 4 akshar ya digit use karo.`,
      self: (x) => `${x} khud ka child nahi ho sakta.`,
      twoParents: (x) => `${x} ke do parent hain. Tree mein root ke alawa har node ka ek hi parent.`,
      cycle: () => 'In edges se loop banta hai. Tree mein cycle nahi hoti.',
      manyRoots: (r) => `Tree ka ek root hota hai, par ${r} ka parent nahi.`,
      tooBig: (n) => `Tree ${n} nodes tak rakho.`,
    },
  },
};

function Drawing({ tree, label, classOf, litEdge, labels, onPick, picked }) {
  const { at } = place(tree);
  const nodes = Object.entries(at).map(([name, spot]) => ({ id: name, text: name, ...spot, state: classOf(name), badge: labels[name] }));
  const byName = new Map(nodes.map((n) => [n.id, n]));
  const edges = [...tree.parent].map(([c, p]) => ({ from: byName.get(p), to: byName.get(c), on: litEdge(p, c) }));
  return <TreeDrawing nodes={nodes} edges={edges} label={label} onPick={onPick} picked={picked} />;
}

function Explore({ tree, L }) {
  const facts = useMemo(() => analyse(tree), [tree]);
  const [picked, setPicked] = useState(tree.kids.get(tree.root)[0] ?? tree.root);
  const [relation, setRelation] = useState('path');
  const [show, setShow] = useState('none');
  const others = related(tree, facts, relation, picked);
  const lit = new Set([picked, ...others]);
  const value = (key) => {
    if (key === 'path') return facts.depth[picked];
    if (key === 'down') return facts.height[picked];
    const names = related(tree, facts, key, picked);
    return list(key === 'subtree' ? [picked, ...names] : names) || L.none;
  };
  const prefix = { depth: 'd=', height: 'h=', degree: 'deg ' };
  const labels = show === 'none' ? {} : Object.fromEntries(facts.order.map((x) => [x, `${prefix[show]}${facts[show][x]}`]));
  const rows = {
    nodes: tree.n,
    edges: tree.n - 1,
    root: tree.root,
    leaves: list(facts.leaves),
    internal: list(facts.internal) || L.none,
    order: facts.maxDegree,
    height: facts.height[tree.root],
  };
  return (
    <>
      <p className="widget-note">{L.tap}</p>
      <div className="lab-canvas">
        <Drawing
          tree={tree}
          label={L.title}
          labels={labels}
          picked={picked}
          onPick={setPicked}
          classOf={(x) => (x === picked ? 'is-now' : others.includes(x) ? 'is-rel' : '')}
          litEdge={(p, c) => lit.has(p) && lit.has(c)}
        />
      </div>
      <p className="widget-say say-block lab-say" aria-live="polite">
        {L.say[relation](picked, others, tree.parent.get(picked))}
      </p>
      <p className="widget-caption">{L.legend}</p>
      <label className="tree-field">
        {L.show}
        <select value={show} onChange={(e) => setShow(e.target.value)}>
          {Object.entries(L.labels).map(([key, name]) => (
            <option key={key} value={key}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <div className="lab-panel">
        <p className="lab-head">{L.about(picked)}</p>
        <div className="tree-rows" role="group" aria-label={L.about(picked)}>
          {RELATIONS.map((key) => (
            <button key={key} aria-pressed={relation === key} onClick={() => setRelation(key)}>
              <span>{L.relations[key]}</span>
              <b className="num">{value(key)}</b>
            </button>
          ))}
        </div>
      </div>
      <div className="lab-panel">
        <p className="lab-head">{L.facts}</p>
        <dl className="lab-vars">
          {Object.entries(rows).map(([key, v]) => (
            <div key={key}>
              <dt>{L.factNames[key]}</dt>
              <dd className="num">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}

function Animate({ tree, L }) {
  const [kind, setKind] = useState('depth');
  const frames = useMemo(() => treeFrames(kind, tree), [kind, tree]);
  const written = (f) => Object.entries(f.labels).map(([x, v]) => `${x} ${v}`).join(', ');
  return (
    <>
      <label className="tree-field">
        {L.algo}
        <select value={kind} onChange={(e) => setKind(e.target.value)}>
          {TREE_ALGOS.map((key) => (
            <option key={key} value={key}>
              {L.algos[key]}
            </option>
          ))}
        </select>
      </label>
      <Player
        key={kind}
        frames={frames}
        say={(f) => L.walk[kind][f.say[0]](...f.say.slice(1))}
        code={TREE_CODE[kind]}
        panel={(f) => [...(kind === 'degree' ? [] : [[L.stack, [...f.stack].reverse().join('  ·  ')]]), [L.written, written(f)]]}
        state={(f) => written(f) || '—'}
      >
        {(f) => (
          <Drawing
            tree={tree}
            label={L.algos[kind]}
            labels={f.labels}
            classOf={(x) => (f.now === x ? 'is-now' : f.rel.includes(x) ? 'is-rel' : f.active.includes(x) ? 'is-wait' : f.done.includes(x) ? 'is-done' : '')}
            litEdge={(p, c) => f.active.includes(p) && f.active.includes(c)}
          />
        )}
      </Player>
      <p className="widget-caption">{L.walkLegend}</p>
    </>
  );
}

export default function TreeExplorer() {
  const { lang } = useStore();
  const L = TEXT[lang];
  const [mode, setMode] = useState('explore');
  const [preset, setPreset] = useState('binary');
  const [text, setText] = useState(TREE_PRESETS.binary);
  const [built, setBuilt] = useState(TREE_PRESETS.binary);
  const tree = useMemo(() => parseTree(built), [built]);
  const [error, setError] = useState(null);

  const build = (next) => {
    const result = parseTree(next);
    setError(result.error ?? null);
    if (!result.error) setBuilt(next);
  };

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
      <label className="tree-field">
        {L.example}
        <select
          value={preset}
          onChange={(e) => {
            setPreset(e.target.value);
            const next = TREE_PRESETS[e.target.value];
            if (next) {
              setText(next);
              build(next);
            }
          }}
        >
          {Object.entries(L.presets).map(([key, name]) => (
            <option key={key} value={key}>
              {name}
            </option>
          ))}
        </select>
      </label>
      {preset === 'own' && (
        <form
          className="tree-own"
          onSubmit={(e) => {
            e.preventDefault();
            build(text);
          }}
        >
          <label className="tree-field">
            {L.own}
            <textarea rows="5" value={text} onChange={(e) => setText(e.target.value)} spellCheck="false" />
          </label>
          <button className="btn btn-quiet" type="submit">
            {L.build}
          </button>
          {error && (
            <p className="lab-error" role="alert">
              {L.errors[error[0]](...error.slice(1))}
            </p>
          )}
        </form>
      )}
      {/* a new tree starts both modes afresh */}
      {mode === 'explore' ? <Explore key={built} tree={tree} L={L} /> : <Animate key={built} tree={tree} L={L} />}
    </figure>
  );
}
