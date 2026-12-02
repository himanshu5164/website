// Tree terminology: read a typed tree, work out every term, and record the depth, height and
// degree walks step by step. Adapted from the tree lesson of the author's DSC Exam Lab.

export const TREE_PRESETS = {
  binary: 'A: B C\nB: D E\nC: F\nE: H I\nF: G',
  general: 'P: Q R S\nQ: T U\nS: V W X\nW: Y',
  skewed: '1: 2\n2: 3\n3: 4\n4: 5',
};
export const TREE_ALGOS = ['depth', 'height', 'degree'];
export const RELATIONS = ['parent', 'children', 'siblings', 'ancestors', 'descendants', 'subtree', 'path', 'down'];
const MAX_NODES = 20;

// "A: B C" lines -> { root, kids, parent, n }, or { error: [key, ...values] }
export function parseTree(text) {
  const kids = new Map();
  const parent = new Map();
  const fail = (...error) => ({ error });
  const lines = text.split(/[;\n]+/).map((s) => s.trim()).filter(Boolean);
  if (!lines.length) return fail('empty');
  for (const line of lines) {
    const [head, ...rest] = line.split(':');
    const top = head.trim();
    const children = rest.join(':').split(/[\s,]+/).filter(Boolean);
    for (const name of [top, ...children]) {
      if (!/^[A-Za-z0-9]{1,4}$/.test(name)) return fail('name', name);
      if (!kids.has(name)) kids.set(name, []);
    }
    for (const child of children) {
      if (child === top) return fail('self', child);
      if (parent.has(child)) return fail('twoParents', child);
      parent.set(child, top);
      kids.get(top).push(child);
    }
  }
  if (kids.size > MAX_NODES) return fail('tooBig', MAX_NODES);
  const roots = [...kids.keys()].filter((name) => !parent.has(name));
  if (!roots.length) return fail('cycle');
  if (roots.length > 1) return fail('manyRoots', roots.join(', '));
  const seen = [roots[0]];
  for (let i = 0; i < seen.length; i++) seen.push(...kids.get(seen[i]));
  if (seen.length !== kids.size) return fail('cycle');
  return { root: roots[0], kids, parent, n: kids.size };
}

export function analyse(tree) {
  const depth = {};
  const height = {};
  const order = []; // preorder
  const walk = (x, d) => {
    order.push(x);
    depth[x] = d;
    height[x] = 1 + Math.max(-1, ...tree.kids.get(x).map((c) => walk(c, d + 1)));
    return height[x];
  };
  walk(tree.root, 0);
  const degree = Object.fromEntries(order.map((x) => [x, tree.kids.get(x).length]));
  return {
    depth,
    height,
    degree,
    order,
    maxDegree: Math.max(...Object.values(degree)),
    leaves: order.filter((x) => !degree[x]),
    internal: order.filter((x) => degree[x]),
  };
}

export function ancestors(tree, x) {
  const out = [];
  for (let at = tree.parent.get(x); at !== undefined; at = tree.parent.get(at)) out.push(at);
  return out;
}
export const descendants = (tree, x) => tree.kids.get(x).flatMap((c) => [c, ...descendants(tree, c)]);
export const siblings = (tree, x) => (tree.parent.has(x) ? tree.kids.get(tree.parent.get(x)).filter((c) => c !== x) : []);

// the longest way down from x, x first
export function downPath(tree, facts, x) {
  const path = [x];
  for (let at = x; tree.kids.get(at).length; ) {
    at = tree.kids.get(at).reduce((best, c) => (facts.height[c] > facts.height[best] ? c : best));
    path.push(at);
  }
  return path;
}

// the other nodes a relation of x points at
export function related(tree, facts, relation, x) {
  if (relation === 'parent') return tree.parent.has(x) ? [tree.parent.get(x)] : [];
  if (relation === 'children') return [...tree.kids.get(x)];
  if (relation === 'siblings') return siblings(tree, x);
  if (relation === 'ancestors' || relation === 'path') return ancestors(tree, x);
  if (relation === 'down') return downPath(tree, facts, x).slice(1);
  return descendants(tree, x);
}

// leaves take the next free column; a parent sits midway above its first and last child
export function place(tree) {
  const at = {};
  let columns = 0;
  let deepest = 0;
  const walk = (x, d) => {
    deepest = Math.max(deepest, d);
    const kids = tree.kids.get(x);
    kids.forEach((c) => walk(c, d + 1));
    at[x] = { column: kids.length ? (at[kids[0]].column + at[kids.at(-1)].column) / 2 : columns++, depth: d };
  };
  walk(tree.root, 0);
  return { at, columns, deepest };
}

export function treeFrames(kind, tree) {
  const facts = analyse(tree);
  const frames = [];
  const active = [];
  const stack = [];
  const done = [];
  const labels = {};
  const list = (names) => names.join(', ') || '—';
  const show = (say, now = null, rel = []) => frames.push({ say, now, rel, active: [...active], done: [...done], labels: { ...labels }, stack: [...stack] });
  const enter = (x, call) => {
    active.push(x);
    stack.push(call);
  };
  const leave = (x) => {
    active.pop();
    stack.pop();
    done.push(x);
  };

  if (kind === 'depth') {
    show(['start', tree.root]);
    const walk = (x, d) => {
      enter(x, `DEPTH(${x}, ${d})`);
      show(['call', x, d], x);
      labels[x] = `d=${d}`;
      show(['set', x, d], x);
      const kids = tree.kids.get(x);
      if (!kids.length) show(['leaf', x], x);
      for (const c of kids) {
        show(['child', x, c, d + 1], x, [c]);
        walk(c, d + 1);
      }
      leave(x);
    };
    walk(tree.root, 0);
    show(['end', facts.height[tree.root]]);
  } else if (kind === 'height') {
    show(['start', tree.root]);
    const walk = (x) => {
      enter(x, `HEIGHT(${x})`);
      show(['call', x], x);
      const kids = tree.kids.get(x);
      if (!kids.length) {
        labels[x] = 'h=0';
        show(['leaf', x], x);
        leave(x);
        return 0;
      }
      show(['has', x, list(kids)], x, kids);
      let max = 0;
      show(['init', x], x);
      for (const c of kids) {
        show(['next', x, c], x, [c]);
        const found = walk(c);
        const old = max;
        max = Math.max(max, found);
        show(['back', x, c, found, old, max], x, [c]);
      }
      labels[x] = `h=${max + 1}`;
      show(['ret', x, max, max + 1], x);
      leave(x);
      return max + 1;
    };
    walk(tree.root);
    show(['end', tree.root, facts.height[tree.root]]);
  } else {
    show(['start', list(facts.order)]);
    for (const x of facts.order) {
      const kids = tree.kids.get(x);
      labels[x] = `deg ${kids.length}`;
      show(['count', x, kids.length, list(kids)], x, kids);
      show([kids.length ? 'isInternal' : 'isLeaf', x, kids.length], x);
      done.push(x);
    }
    show(['end', facts.maxDegree, list(facts.leaves), list(facts.internal), tree.n]);
  }
  return frames;
}

export const TREE_CODE = {
  depth: [
    ['start: DEPTH(root, 0)', 'start', 'end'],
    ['DEPTH(node, d)', 'call'],
    ['  depth[node] ← d', 'set'],
    ['  for each child c (a leaf has none)', 'leaf'],
    ['    DEPTH(c, d + 1)', 'child'],
  ],
  height: [
    ['start: HEIGHT(root)', 'start', 'end'],
    ['HEIGHT(node)', 'call'],
    ['  if no children: return 0', 'leaf', 'has'],
    ['  maxH ← 0', 'init'],
    ['  for each child c', 'next'],
    ['    maxH ← max(maxH, HEIGHT(c))', 'back'],
    ['  return 1 + maxH', 'ret'],
  ],
  degree: [
    ['for each node: root, then subtrees', 'start'],
    ['  degree ← number of children', 'count'],
    ['  if degree = 0: it is a leaf', 'isLeaf'],
    ['  else: it is an internal node', 'isInternal'],
    ['order of tree ← biggest degree', 'end'],
  ],
};

// A binary tree given as [text, left, right] arrays, ready to draw. The column is the inorder
// position, so a left child is always drawn left of its parent, even when it is the only child.
export function binaryShape(root) {
  const nodes = [];
  const edges = [];
  const walk = (tree, depth, id) => {
    if (!tree) return null;
    const [text, left, right] = tree;
    const first = walk(left, depth + 1, `${id}l`);
    const node = { id, text: String(text), column: nodes.length, depth };
    nodes.push(node);
    const second = walk(right, depth + 1, `${id}r`);
    for (const child of [first, second]) if (child) edges.push({ from: node, to: child });
    return node;
  };
  walk(root, 0, 'n');
  return { nodes, edges };
}

// a heap kept in an array, as [text, left, right]
export const heapTree = (items, i = 0) => (i < items.length ? [items[i], heapTree(items, 2 * i + 1), heapTree(items, 2 * i + 2)] : null);

// the shape with a state on the chosen nodes
export function paint(shape, state) {
  const nodes = shape.nodes.map((n) => ({ ...n, state: state(n) }));
  const byId = new Map(nodes.map((n) => [n.id, n]));
  return { nodes, edges: shape.edges.map((e) => ({ ...e, from: byId.get(e.from.id), to: byId.get(e.to.id) })) };
}
