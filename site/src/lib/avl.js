// AVL insertion step by step, showing each of the four rotations (LL, RR, LR, RL).

export const AVL_PRESETS = {
  ll: [30, 20, 10],
  rr: [10, 20, 30],
  lr: [30, 10, 20],
  rl: [10, 30, 20],
  mixed: [10, 20, 30, 25, 28, 5, 1],
};

const height = (n) => (n ? 1 + Math.max(height(n.left), height(n.right)) : 0);
export const balance = (n) => height(n.left) - height(n.right);
// [value, left, right] arrays, ready to draw
const picture = (n) => n && [n.value, picture(n.left), picture(n.right)];
const factors = (n, out = {}) => {
  if (!n) return out;
  out[n.value] = balance(n);
  factors(n.left, out);
  return factors(n.right, out);
};

// the child on the "from" side climbs above its parent
function turn(node, from) {
  const to = from === 'left' ? 'right' : 'left';
  const up = node[from];
  node[from] = up[to];
  up[to] = node;
  return up;
}

export function avlFrames(values) {
  let root = null;
  const frames = [];
  let rotations = 0;
  const show = (say, mark = []) => frames.push({ say, mark, tree: picture(root), bf: factors(root), rotations });
  show(['start']);

  for (const value of values) {
    // walk down as in a search tree, remembering the way
    const path = [];
    for (let at = root; at; at = value < at.value ? at.left : at.right) path.push(at);
    const fresh = { value, left: null, right: null };
    const parent = path.at(-1);
    if (!parent) root = fresh;
    else parent[value < parent.value ? 'left' : 'right'] = fresh;
    show(['insert', value], [value]);

    // check the way back up; the first unbalanced node is the one to fix
    let fixed = false;
    for (let i = path.length - 1; i >= 0 && !fixed; i--) {
      const node = path[i];
      const bf = balance(node);
      if (Math.abs(bf) < 2) continue;
      fixed = true;
      const side = bf > 0 ? 'left' : 'right';
      const child = node[side];
      const inner = side === 'left' ? 'right' : 'left';
      const zigzag = balance(child) * bf < 0;
      const kind = `${side[0]}${zigzag ? inner[0] : side[0]}`; // ll, rr, lr or rl
      show(['unbalanced', node.value, bf, kind.toUpperCase()], [node.value, child.value]);
      if (zigzag) {
        const grand = child[inner];
        node[side] = turn(child, inner);
        rotations++;
        show([`${kind}1`, child.value, grand.value], [child.value, grand.value]);
      }
      const up = turn(node, side);
      rotations++;
      if (i === 0) root = up;
      else path[i - 1][path[i - 1].left === node ? 'left' : 'right'] = up;
      show([zigzag ? `${kind}2` : kind, node.value, up.value], [up.value, node.value]);
    }
    show(['balanced', value]);
  }
  show(['end', height(root) - 1, rotations]);
  return frames;
}

// delete from the tree that the insert lesson builds; more than one node may need a rotation
export function avlDeleteFrames(values, targets) {
  const grow = (t) => t && { value: t[0], left: grow(t[1]), right: grow(t[2]) };
  let root = grow(avlFrames(values).at(-1).tree);
  let rotations = 0;
  const frames = [];
  const show = (say, mark = []) => frames.push({ say, mark, tree: picture(root), bf: factors(root), rotations });
  // puts "next" where "old" hangs
  const hang = (parent, old, next) => {
    if (!parent) root = next;
    else parent[parent.left === old ? 'left' : 'right'] = next;
  };

  show(['start']);
  for (const target of targets) {
    const path = [];
    let node = root;
    while (node && node.value !== target) {
      show(['down', target, node.value], [node.value]);
      path.push(node);
      node = target < node.value ? node.left : node.right;
    }
    if (!node) {
      show(['notFound', target]);
      continue;
    }
    show(['found', target], [target]);
    if (node.left && node.right) {
      path.push(node);
      let next = node.right;
      while (next.left) {
        path.push(next);
        next = next.left;
      }
      // swap the two values, so the one to delete sits on a node with at most one child
      [node.value, next.value] = [next.value, target];
      show(['successor', target, node.value], [target, node.value]);
      node = next;
    }
    const child = node.left ?? node.right;
    hang(path.at(-1), node, child);
    if (child) show(['oneChild', target, child.value], [child.value]);
    else show(['leaf', target]);

    // check every node on the way back up
    for (let i = path.length - 1; i >= 0; i--) {
      const top = path[i];
      const bf = balance(top);
      if (Math.abs(bf) < 2) continue;
      const side = bf > 0 ? 'left' : 'right';
      const inner = side === 'left' ? 'right' : 'left';
      const heavy = top[side];
      const zigzag = balance(heavy) * bf < 0; // a level child counts as a straight line
      const kind = `${side[0]}${zigzag ? inner[0] : side[0]}`;
      show(['unbalanced', top.value, bf, kind.toUpperCase()], [top.value, heavy.value]);
      if (zigzag) {
        const grand = heavy[inner];
        top[side] = turn(heavy, inner);
        rotations++;
        show([`${kind}1`, heavy.value, grand.value], [heavy.value, grand.value]);
      }
      const up = turn(top, side);
      rotations++;
      hang(path[i - 1], top, up);
      show([zigzag ? `${kind}2` : kind, top.value, up.value], [up.value, top.value]);
    }
    show(['done', target]);
  }
  show(['end', Math.max(0, height(root) - 1), rotations]);
  return frames;
}

export const AVL_DELETE_CODE = [
  ['find the node', 'start', 'down', 'found', 'notFound'],
  ['two children: swap with the next value', 'successor'],
  ['remove it; an only child moves up', 'leaf', 'oneChild'],
  ['walk back up, check every balance', 'unbalanced'],
  ['  LL: rotate right', 'll'],
  ['  RR: rotate left', 'rr'],
  ['  LR: rotate left on the child,', 'lr1'],
  ['      then rotate right', 'lr2'],
  ['  RL: rotate right on the child,', 'rl1'],
  ['      then rotate left', 'rl2'],
  ['every balance is −1, 0 or +1', 'done', 'end'],
];

export const AVL_CODE = [
  ['insert like in a search tree', 'start', 'insert'],
  ['walk back up, check balance = left − right', 'unbalanced'],
  ['  LL: rotate right', 'll'],
  ['  RR: rotate left', 'rr'],
  ['  LR: rotate left on the child,', 'lr1'],
  ['      then rotate right', 'lr2'],
  ['  RL: rotate right on the child,', 'rl1'],
  ['      then rotate left', 'rl2'],
  ['every balance is −1, 0 or +1', 'balanced', 'end'],
];
