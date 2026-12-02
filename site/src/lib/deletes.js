// Deletion step by step from a red-black tree, a B tree and a B+ tree. Each starts from the
// tree that the insert lesson builds.
import { rbFrames, bFrames } from './balanced.js';

const picture = (n) => n && [n.value, picture(n.left), picture(n.right)];
const colours = (n, out = {}) => {
  if (!n) return out;
  out[n.value] = n.red ? 'red' : 'black';
  colours(n.left, out);
  return colours(n.right, out);
};

export function rbDeleteFrames(values, targets) {
  const built = rbFrames(values).at(-1);
  const grow = (t, parent) => {
    if (!t) return null;
    const node = { value: t[0], red: built.colour[t[0]] === 'red', parent };
    node.left = grow(t[1], node);
    node.right = grow(t[2], node);
    return node;
  };
  let root = grow(built.tree, null);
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
  // puts "next" where "node" hangs
  const replace = (node, next) => {
    if (!node.parent) root = next;
    else node.parent[node.parent.left === node ? 'left' : 'right'] = next;
    if (next) next.parent = node.parent;
  };

  // a black leaf is leaving, so its side is one black node short
  const repair = (leaf) => {
    let x = leaf;
    while (x !== root && !x.red) {
      const p = x.parent;
      const side = p.left === x ? 'left' : 'right';
      const other = side === 'left' ? 'right' : 'left';
      let s = p[other];
      if (s.red) {
        s.red = false;
        p.red = true;
        rotate(p, side);
        show(['case1', s.value, p.value], [x.value, s.value, p.value]);
        s = p[other];
      }
      if (!s.left?.red && !s.right?.red) {
        s.red = true;
        x = p;
        show(['case2', s.value, p.value], [s.value, p.value]);
        continue;
      }
      if (!s[other]?.red) {
        const near = s[side];
        near.red = false;
        s.red = true;
        rotate(s, other);
        show(['case3', s.value, near.value], [s.value, near.value]);
        s = near;
      }
      const far = s[other];
      s.red = p.red;
      p.red = false;
      far.red = false;
      rotate(p, side);
      show(['case4', p.value, s.value], [p.value, s.value, far.value]);
      return;
    }
    if (x.red) {
      x.red = false;
      show(['absorb', x.value], [x.value]);
    }
  };

  show(['start']);
  for (const target of targets) {
    let node = root;
    while (node && node.value !== target) {
      show(['down', target, node.value], [node.value]);
      node = target < node.value ? node.left : node.right;
    }
    if (!node) {
      show(['notFound', target]);
      continue;
    }
    show(['found', target], [target]);
    if (node.left && node.right) {
      let next = node.right;
      while (next.left) next = next.left;
      // swap the two values, so the one to delete sits on a node with at most one child
      [node.value, next.value] = [next.value, target];
      show(['successor', target, node.value], [target, node.value]);
      node = next;
    }
    const child = node.left ?? node.right;
    if (node.red) {
      replace(node, null);
      show(['removeRed', target]);
    } else if (child) {
      replace(node, child);
      child.red = false;
      show(['redChild', target, child.value], [child.value]);
    } else if (!node.parent) {
      root = null;
      show(['removed', target]);
    } else {
      show(['double', target], [target]);
      repair(node);
      replace(node, null);
      show(['removed', target]);
    }
    show(['done', target]);
  }
  show(['end', rotations]);
  return frames;
}

export const RB_DELETE_CODE = [
  ['find the node', 'start', 'down', 'found', 'notFound'],
  ['two children: swap with the next value', 'successor'],
  ['red node: just remove it', 'removeRed'],
  ['black node, red child: child takes its place', 'redChild'],
  ['black leaf: first repair the missing black', 'double'],
  ['  red sibling: swap colours, rotate parent', 'case1'],
  ['  black nephews: sibling red, move up', 'case2', 'absorb'],
  ['  near nephew red: rotate the sibling', 'case3'],
  ['  far nephew red: recolour, rotate parent', 'case4'],
  ['  now remove the leaf', 'removed'],
  ['all the colour rules hold', 'done', 'end'],
];

const keysOf = (node) => node.keys.join(' | ');
const copy = (n) => n && { id: n.id, keys: [...n.keys], kids: n.kids && n.kids.map(copy) };

export function bDeleteFrames(values, order, plus, targets) {
  let root = copy(bFrames(values, order, plus).at(-1).tree);
  const innerMin = Math.ceil(order / 2) - 1;
  const leafMin = plus ? Math.ceil((order - 1) / 2) : innerMin;
  let merges = 0;
  const frames = [];
  const show = (say, mark = []) => frames.push({ say, mark, tree: root && copy(root), merges });

  show(['start', order, leafMin]);
  for (const target of targets) {
    const path = [];
    let node = root;
    // a B+ tree keeps every key in a leaf; a B tree may find it on the way down
    while (node?.kids && (plus || !node.keys.includes(target))) {
      let i = node.keys.findIndex((k) => target < k);
      if (i < 0) i = node.keys.length;
      show(['down', target, keysOf(node)], [node.id]);
      path.push([node, i]);
      node = node.kids[i];
    }
    if (!node?.keys.includes(target)) {
      show(['notFound', target]);
      continue;
    }
    if (node.kids) {
      const i = node.keys.indexOf(target);
      path.push([node, i]);
      let leaf = node.kids[i];
      while (leaf.kids) {
        path.push([leaf, leaf.kids.length - 1]);
        leaf = leaf.kids.at(-1);
      }
      const moved = leaf.keys.pop();
      node.keys[i] = moved;
      show(['replace', target, moved], [node.id, leaf.id]);
      node = leaf;
    } else {
      node.keys = node.keys.filter((k) => k !== target);
      show(['remove', target, keysOf(node)], [node.id]);
    }

    while (path.length) {
      const least = node.kids ? innerMin : leafMin;
      if (node.keys.length >= least) break;
      show(['underflow', keysOf(node), least], [node.id]);
      const [parent, i] = path.pop();
      const left = parent.kids[i - 1];
      const right = parent.kids[i + 1];
      const bLeaf = plus && !node.kids;
      if (left && left.keys.length > least) {
        if (bLeaf) {
          node.keys.unshift(left.keys.pop());
          parent.keys[i - 1] = node.keys[0];
        } else {
          node.keys.unshift(parent.keys[i - 1]);
          parent.keys[i - 1] = left.keys.pop();
          if (node.kids) node.kids.unshift(left.kids.pop());
        }
        show(['borrowLeft', parent.keys[i - 1]], [node.id, left.id, parent.id]);
      } else if (right && right.keys.length > least) {
        if (bLeaf) {
          node.keys.push(right.keys.shift());
          parent.keys[i] = right.keys[0];
        } else {
          node.keys.push(parent.keys[i]);
          parent.keys[i] = right.keys.shift();
          if (node.kids) node.kids.push(right.kids.shift());
        }
        show(['borrowRight', parent.keys[i]], [node.id, right.id, parent.id]);
      } else {
        const j = left ? i - 1 : i;
        const [first, second] = [parent.kids[j], parent.kids[j + 1]];
        const between = parent.keys[j];
        if (!bLeaf) first.keys.push(between); // a B+ leaf merge just drops the guide key
        first.keys.push(...second.keys);
        if (first.kids) first.kids.push(...second.kids);
        parent.keys.splice(j, 1);
        parent.kids.splice(j + 1, 1);
        merges++;
        show([bLeaf ? 'mergeLeaf' : 'merge', between, keysOf(first)], [first.id, parent.id]);
      }
      node = parent;
    }
    if (root.keys.length === 0) {
      root = root.kids ? root.kids[0] : null;
      show(['shrink'], root ? [root.id] : []);
    }
    show(['done', target]);
  }
  show(['end', merges]);
  return frames;
}

export const B_DELETE_CODE = [
  ['find the key', 'start', 'down', 'notFound'],
  ['in an inner node: put the key before it there', 'replace'],
  ['remove the key from the leaf', 'remove'],
  ['while a node has too few keys', 'underflow'],
  ['  borrow from a sibling with spare keys', 'borrowLeft', 'borrowRight'],
  ['  else merge with a sibling and a parent key', 'merge', 'mergeLeaf'],
  ['if the root is empty, drop it', 'shrink'],
  ['the tree is a B tree again', 'done', 'end'],
];

export const BPLUS_DELETE_CODE = [
  ['go down to the leaf', 'start', 'down', 'notFound'],
  ['remove the key from the leaf', 'remove'],
  ['while a node has too few keys', 'underflow'],
  ['  borrow from a sibling, update the parent key', 'borrowLeft', 'borrowRight'],
  ['  merge leaves: drop the parent key', 'mergeLeaf'],
  ['  merge inner nodes: pull the parent key down', 'merge'],
  ['if the root is empty, drop it', 'shrink'],
  ['leaves stay linked and level', 'done', 'end'],
];
