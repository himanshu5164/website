// Insertion step by step into a red-black tree, a B tree and a B+ tree.

/* ---------- red-black tree ---------- */
export const RB_PRESETS = {
  recolour: [10, 5, 15, 1],
  ll: [30, 20, 10],
  rr: [10, 20, 30],
  lr: [30, 10, 20],
  rl: [10, 30, 20],
  mixed: [10, 20, 30, 15, 25, 5, 1],
};

// [value, left, right] arrays, ready to draw
const picture = (n) => n && [n.value, picture(n.left), picture(n.right)];
const colours = (n, out = {}) => {
  if (!n) return out;
  out[n.value] = n.red ? 'red' : 'black';
  colours(n.left, out);
  return colours(n.right, out);
};
const height = (n) => (n ? 1 + Math.max(height(n.left), height(n.right)) : 0);

export function rbFrames(values) {
  let root = null;
  let rotations = 0;
  const frames = [];
  const show = (say, mark = []) => frames.push({ say, mark, tree: picture(root), colour: colours(root), rotations });

  // "to" is the direction the node goes down; its other child climbs into its place
  const rotate = (node, to) => {
    const from = to === 'left' ? 'right' : 'left';
    const up = node[from];
    node[from] = up[to];
    if (up[to]) up[to].parent = node;
    up.parent = node.parent;
    if (!node.parent) root = up;
    else node.parent[node.parent.left === node ? 'left' : 'right'] = up;
    up[to] = node;
    node.parent = up;
    rotations++;
  };

  show(['start']);
  for (const value of values) {
    let parent = null;
    for (let at = root; at; at = value < at.value ? at.left : at.right) parent = at;
    let z = { value, red: true, left: null, right: null, parent };
    if (!parent) root = z;
    else parent[value < parent.value ? 'left' : 'right'] = z;
    show(['insert', value], [value]);

    // the root is always black; a black parent needs no repair
    const settle = (node) => {
      if (!node.parent) {
        node.red = false;
        show(['root', node.value], [node.value]);
      } else if (!node.parent.red) show(['fine', node.parent.value], [node.value, node.parent.value]);
    };
    settle(z);
    while (z.parent?.red) {
      const p = z.parent;
      const g = p.parent;
      const side = g.left === p ? 'left' : 'right';
      const other = side === 'left' ? 'right' : 'left';
      const uncle = g[other];
      if (uncle?.red) {
        p.red = uncle.red = false;
        g.red = true;
        z = g;
        show(['uncle', p.value, uncle.value, g.value], [p.value, uncle.value, g.value]);
        settle(g);
        continue;
      }
      let top = p;
      if (p[other] === z) {
        rotate(p, side);
        show([side === 'left' ? 'zigLeft' : 'zigRight', p.value, z.value], [p.value, z.value]);
        top = z;
        z = p;
      }
      top.red = false;
      g.red = true;
      show(['swap', top.value, g.value], [top.value, g.value]);
      rotate(g, other);
      show([other === 'right' ? 'turnRight' : 'turnLeft', g.value, top.value], [top.value, g.value]);
    }
    show(['done', value]);
  }
  show(['end', height(root) - 1, rotations]);
  return frames;
}

export const RB_CODE = [
  ['insert like a search tree, colour it red', 'start', 'insert'],
  ['if it is the root, colour it black', 'root'],
  ['else if its parent is black, nothing to fix', 'fine'],
  ['while the parent is red'],
  ['  red uncle: parent, uncle black, grandparent red', 'uncle'],
  ['  black uncle, zigzag: rotate at the parent', 'zigLeft', 'zigRight'],
  ['  black uncle: swap parent and grandparent colours', 'swap'],
  ['    then rotate at the grandparent', 'turnLeft', 'turnRight'],
  ['all the colour rules hold again', 'done', 'end'],
];

/* ---------- B tree and B+ tree ---------- */
export const B_PRESETS = [10, 20, 30, 40, 50, 60, 70, 25, 5];
export const ORDERS = [3, 4, 5]; // the most children a node may have

const keysOf = (node) => node.keys.join(' | ');
const copy = (n) => ({ id: n.id, keys: [...n.keys], kids: n.kids && n.kids.map(copy) });

export function bFrames(values, order, plus = false) {
  let made = 0;
  const make = (keys, kids = null) => ({ id: `k${made++}`, keys, kids });
  let root = make([]);
  let splits = 0;
  const frames = [];
  const show = (say, mark = []) => frames.push({ say, mark, tree: root.keys.length ? copy(root) : null, splits });

  show(['start', order, order - 1]);
  for (const value of values) {
    const path = [];
    let node = root;
    while (node.kids) {
      let i = node.keys.findIndex((k) => value < k);
      if (i < 0) i = node.keys.length;
      show(['down', value, keysOf(node)], [node.id]);
      path.push([node, i]);
      node = node.kids[i];
    }
    node.keys = [...node.keys, value].sort((a, b) => a - b);
    show(['add', value, keysOf(node)], [node.id]);

    while (node.keys.length > order - 1) {
      show(['full', keysOf(node), order - 1], [node.id]);
      const mid = Math.floor(node.keys.length / 2);
      const copies = plus && !node.kids; // a B+ leaf keeps the key and sends up a copy
      const up = node.keys[mid];
      const right = make(node.keys.slice(copies ? mid : mid + 1), node.kids && node.kids.slice(mid + 1));
      node.keys = node.keys.slice(0, mid);
      if (node.kids) node.kids = node.kids.slice(0, mid + 1);
      splits++;
      const above = path.pop();
      if (!above) {
        root = make([up], [node, right]);
        show([copies ? 'copyRoot' : 'moveRoot', up], [root.id, node.id, right.id]);
        node = root;
      } else {
        const [parent, i] = above;
        parent.keys.splice(i, 0, up);
        parent.kids.splice(i + 1, 0, right);
        show([copies ? 'copyUp' : 'moveUp', up], [parent.id, node.id, right.id]);
        node = parent;
      }
    }
    show(['done', value]);
  }
  let depth = 0;
  for (let at = root; at.kids; at = at.kids[0]) depth++;
  show(['end', depth, splits]);
  return frames;
}

// nodes and edges for the drawing; a B+ tree also links its leaves from left to right
export function bShape(tree, plus = false) {
  const nodes = [];
  const edges = [];
  let column = 0;
  let before = null;
  const walk = (n, depth) => {
    const kids = n.kids?.map((k) => walk(k, depth + 1));
    const node = { id: n.id, text: keysOf(n), column: kids ? (kids[0].column + kids.at(-1).column) / 2 : column++, depth };
    nodes.push(node);
    kids?.forEach((child) => edges.push({ from: node, to: child }));
    if (plus && !kids) {
      if (before) edges.push({ from: before, to: node, link: true });
      before = node;
    }
    return node;
  };
  walk(tree, 0);
  return { nodes, edges };
}

export const B_CODE = [
  ['go down to the right leaf', 'start', 'down'],
  ['insert the key in order', 'add'],
  ['while a node has too many keys', 'full'],
  ['  split it around the middle key'],
  ['  move the middle key up', 'moveUp'],
  ['  no parent: make a new root', 'moveRoot'],
  ['all leaves stay at the same depth', 'done', 'end'],
];

export const BPLUS_CODE = [
  ['go down to the right leaf', 'start', 'down'],
  ['insert the key in order', 'add'],
  ['while a node has too many keys', 'full'],
  ['  leaf: split, COPY the middle key up', 'copyUp'],
  ['  inner node: split, MOVE the middle key up', 'moveUp'],
  ['  no parent: make a new root', 'copyRoot', 'moveRoot'],
  ['leaves stay linked and level', 'done', 'end'],
];
